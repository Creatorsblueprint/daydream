import React from "react";
import { ProcessIcon, type ProcessIconKey } from "@/components/branding/ProcessIcons";

interface MobileProcessNode {
  step: string;
  id: ProcessIconKey;
  title: string;
  caption: string;
  gridPos: string;
}

const MOBILE_PROCESS_NODES: MobileProcessNode[] = [
  {
    step: "01",
    id: "imagine",
    title: "Imagine",
    caption: "Understand your vision",
    gridPos: "col-start-1 row-start-1",
  },
  {
    step: "02",
    id: "design",
    title: "Design",
    caption: "Shape the experience",
    gridPos: "col-start-2 row-start-1",
  },
  {
    step: "03",
    id: "build",
    title: "Build",
    caption: "Bring it to life",
    gridPos: "col-start-2 row-start-2",
  },
  {
    step: "04",
    id: "launch",
    title: "Launch",
    caption: "Make it real",
    gridPos: "col-start-1 row-start-2",
  },
  {
    step: "05",
    id: "discover",
    title: "Discover",
    caption: "Reach your audience",
    gridPos: "col-start-1 row-start-3",
  },
  {
    step: "06",
    id: "grow",
    title: "Grow",
    caption: "Keep improving",
    gridPos: "col-start-2 row-start-3",
  },
];

export function MobileProcessJourney() {
  return (
    <div className="relative mx-auto max-w-[350px] pt-2">
      {/* Snaking Blueprint dashed line connecting 01 → 02 → 03 → 04 → 05 → 06 */}
      <svg
        viewBox="0 0 320 380"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-2 h-[calc(100%-16px)] w-full"
      >
        <path
          d="M 80 30 L 240 30 C 292 30, 296 98, 296 98 C 296 98, 292 168, 240 168 L 80 168 C 28 168, 24 236, 24 236 C 24 236, 28 306, 80 306 L 240 306"
          stroke="#064EF5"
          strokeOpacity="0.4"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
      </svg>

      <ol className="relative z-10 grid grid-cols-2 grid-rows-3 gap-x-4 gap-y-6">
        {MOBILE_PROCESS_NODES.map((node) => (
          <li
            key={node.id}
            className={`${node.gridPos} flex flex-col items-center text-center`}
          >
            <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#E2D5C4] bg-[#FAF6F0] shadow-[0_6px_16px_rgba(17,17,17,0.05)]">
              <ProcessIcon name={node.id} className="h-10 w-10" />
              <span className="absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#064EF5] px-1 text-[10px] font-bold text-[#FFFFFF] shadow-sm">
                {node.step}
              </span>
            </div>
            <h3 className="mt-2 font-display text-[16px] font-bold tracking-[-0.015em] text-[#111111]">
              {node.title}
            </h3>
            <p className="mt-0.5 text-[12px] leading-[1.35] text-[#4A4742]">
              {node.caption}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
