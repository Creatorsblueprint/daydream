import React from "react";

export function BrandComposition({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative w-full select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 480 340"
        fill="none"
        className="w-full h-auto"
      >
        {/* Warm organic paper backdrop */}
        <rect x="28" y="18" width="248" height="214" rx="24" fill="#EFE5D8" />

        {/* Signature interlocking quarter-arches (Blueprint Blue + Dream Black) */}
        <path
          d="M276 292H154C154 224.621 208.621 170 276 170V292Z"
          fill="#064EF5"
        />
        <path
          d="M276 292H398C398 224.621 343.379 170 276 170V292Z"
          fill="#111111"
        />

        {/* Overlapping studio browser panel */}
        <rect
          x="56"
          y="46"
          width="264"
          height="182"
          rx="14"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="2.4"
        />
        <path
          d="M56 60C56 52.268 62.268 46 70 46H306C313.732 46 320 52.268 320 60V74H56V60Z"
          fill="#FAF6F0"
          stroke="#111111"
          strokeWidth="2.4"
        />
        <circle cx="76" cy="60" r="3.2" fill="#111111" />
        <circle cx="88" cy="60" r="3.2" fill="#111111" />
        <circle cx="100" cy="60" r="3.2" fill="#064EF5" />

        {/* Subtle editorial grid lines inside browser */}
        <line x1="84" y1="98" x2="210" y2="98" stroke="#E2D5C4" strokeWidth="2" strokeLinecap="round" />
        <line x1="84" y1="186" x2="188" y2="186" stroke="#E2D5C4" strokeWidth="2" strokeLinecap="round" />
        <line x1="84" y1="198" x2="152" y2="198" stroke="#E2D5C4" strokeWidth="2" strokeLinecap="round" />

        {/* Centered Double-D mark inside canvas */}
        <path
          d="M 183 158 L 166 158 C 154 158 149 151.5 149 144 C 149 136.5 154 130 166 130 C 177 130 184.5 132.5 187 137.5"
          stroke="#111111"
          strokeWidth="7.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 181 116 L 198 116 C 210 116 215 122.5 215 130 C 215 137.5 210 144 198 144 L 177 144"
          stroke="#111111"
          strokeWidth="7.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Overlapping mobile product frame */}
        <rect
          x="294"
          y="84"
          width="132"
          height="208"
          rx="18"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="2.4"
        />
        <rect x="340" y="96" width="40" height="4" rx="2" fill="#111111" />
        <rect x="314" y="118" width="42" height="42" rx="8" fill="#064EF5" />
        <rect
          x="364"
          y="118"
          width="42"
          height="42"
          rx="8"
          fill="#EFE5D8"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect x="314" y="172" width="92" height="13" rx="4" fill="#111111" />
        <rect x="314" y="194" width="64" height="9" rx="3" fill="#E2D5C4" />
        <rect
          x="314"
          y="214"
          width="92"
          height="52"
          rx="8"
          fill="#FAF6F0"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect x="328" y="242" width="12" height="14" rx="2" fill="#111111" />
        <rect x="347" y="234" width="12" height="22" rx="2" fill="#111111" />
        <rect x="366" y="226" width="12" height="30" rx="2" fill="#064EF5" />

        {/* Selective Blueprint Spark */}
        <path
          d="M424 44C425.5 56 432 62.5 444 64C432 65.5 425.5 72 424 84C422.5 72 416 65.5 404 64C416 62.5 422.5 56 424 44Z"
          fill="#064EF5"
        />
      </svg>
    </div>
  );
}
