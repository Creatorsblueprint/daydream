"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";

interface TapToExpandImageProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  badgeLabel?: string;
}

export function TapToExpandImage({
  src,
  alt,
  aspectClassName = "aspect-[1440/900]",
  className = "object-cover object-top",
  sizes = "(max-width: 768px) 100vw, 640px",
  preload = false,
  badgeLabel = "Expand",
}: TapToExpandImageProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <>
      <div
        className={`relative ${aspectClassName} w-full overflow-hidden rounded-xl border border-[#E2D5C4] group/expand`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          preload={preload}
          quality={95}
          sizes={sizes}
          className={className}
        />
        <button
          type="button"
          data-track-action="expand_image"
          data-track-label={`Expand: ${alt}`}
          onClick={() => setOpen(true)}
          aria-label={`Expand preview: ${alt}`}
          className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#111111]/85 px-3 py-1.5 text-[11px] font-semibold text-[#FFFFFF] backdrop-blur-sm shadow-md hover:bg-[#064EF5] transition-colors cursor-pointer min-h-[34px]"
        >
          <Maximize2 className="w-3 h-3" aria-hidden="true" />
          <span>{badgeLabel}</span>
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#0B0C10]/92 p-4 sm:p-8 backdrop-blur-sm"
        >
          <div className="mb-3 flex w-full max-w-5xl items-center justify-between gap-4">
            <p className="text-xs sm:text-sm font-medium text-[#E2E8F0] line-clamp-1">
              {alt}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close expanded preview"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF]/15 text-[#FFFFFF] hover:bg-[#FFFFFF]/25 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[82vh] w-full max-w-5xl overflow-auto rounded-2xl border border-[#FFFFFF]/15 bg-[#111111] shadow-2xl"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              className="block h-auto w-full object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
