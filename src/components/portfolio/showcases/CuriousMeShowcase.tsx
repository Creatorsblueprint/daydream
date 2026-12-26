"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { CuriousMeIphoneStage } from "@/components/portfolio/showcases/CuriousMeIphoneStage";

interface CuriousMeShowcaseProps {
  project: Project;
}

export function CuriousMeShowcase({ project }: CuriousMeShowcaseProps) {
  return (
    <article
      aria-labelledby="curiousme-heading"
      className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] border border-[#E2D5C4] bg-[#FFFFFF] text-[#111111] shadow-[0_20px_50px_-30px_rgba(17,17,17,0.16)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Interactive iPhone Screen Switching Across CuriousMe App Sections */}
        <div className="lg:col-span-7">
          <CuriousMeIphoneStage variant="feature" className="h-full rounded-none" />
        </div>

        {/* Clean High-Contrast Editorial Copy */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#064EF5]">
              Mobile Application · Apple iOS
            </p>
            <h3
              id="curiousme-heading"
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111111]"
            >
              {project.name}
            </h3>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#3A3835]">
              {project.fullDescription}
            </p>

            <ul className="space-y-2 border-t border-[#E2D5C4] pt-4 text-[14px] text-[#3A3835]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#064EF5]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#E2D5C4] pt-4 flex items-center justify-between">
            <Link
              href={`/work/${project.slug}`}
              className="group inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-white hover:bg-[#064EF5] transition-colors min-h-[44px]"
            >
              <span>Explore CuriousMe</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <span className="text-xs font-medium text-[#635F59]">
              Caroline Labouchere
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
