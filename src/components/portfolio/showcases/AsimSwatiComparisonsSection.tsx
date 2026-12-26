"use client";

import React, { useState } from "react";
import type { SectionBeforeAfterComparison } from "@/data/projects";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";

interface AsimSwatiComparisonsSectionProps {
  comparisons: SectionBeforeAfterComparison[];
}

export function AsimSwatiComparisonsSection({
  comparisons,
}: AsimSwatiComparisonsSectionProps) {
  const [activeId, setActiveId] = useState(comparisons[0]?.id ?? "");

  if (comparisons.length === 0) return null;

  const current =
    comparisons.find((c) => c.id === activeId) ?? comparisons[0];

  return (
    <section aria-labelledby="section-comparisons-heading" className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#064EF5]">
            Section-by-Section Transformation
          </p>
          <h2
            id="section-comparisons-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#111111]"
          >
            {current.title}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Asim Swati section comparisons"
          className="flex sm:inline-flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap rounded-full border border-[#E2D5C4] bg-[#FFFFFF] p-1 max-w-full"
        >
          {comparisons.map((item) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(item.id)}
                className={`shrink-0 rounded-full px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer min-h-[36px] ${
                  active
                    ? "bg-[#111111] text-white"
                    : "text-[#3A3835] hover:text-[#111111]"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      <BeforeAfterSlider
        key={current.id}
        beforeImage={current.beforeImage}
        afterImage={current.afterImage}
        beforeLabel={current.beforeLabel}
        afterLabel={current.afterLabel}
        caption={current.caption}
        tone="light"
      />
    </section>
  );
}
