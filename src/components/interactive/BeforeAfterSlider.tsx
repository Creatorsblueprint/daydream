"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import type { MediaAsset } from "@/data/projects";
import { getNearestSectionId, trackEvent } from "@/lib/analytics";

interface BeforeAfterSliderProps {
  beforeImage: MediaAsset;
  afterImage: MediaAsset;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
  initialPosition?: number;
  tone?: "light" | "dark";
  compact?: boolean;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before",
  afterLabel = "After",
  caption,
  initialPosition = 50,
  tone = "light",
  compact = false,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const clamp = (val: number) => Math.max(0, Math.min(100, Math.round(val)));

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clamp(pct));
  }, []);

  const handleSliderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handleSliderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handleSliderPointerUp = () => {
    if (isDragging) {
      trackEvent("ui_click", {
        action_name: "before_after_drag",
        element_label: caption ?? `${beforeLabel} / ${afterLabel}`,
        section_id: getNearestSectionId(containerRef.current),
        page_path: window.location.pathname,
      });
    }
    setIsDragging(false);
  };

  const handleFrameClick = (e: React.MouseEvent<HTMLDivElement>) => {
    updateFromClientX(e.clientX);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 3;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => clamp(p - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => clamp(p + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  };

  const isDark = tone === "dark";

  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      <div
        ref={containerRef}
        onClick={handleFrameClick}
        className={`relative w-full aspect-[16/10] overflow-hidden rounded-2xl border select-none touch-pan-y cursor-pointer ${
          isDark
            ? "border-[#2A261E] bg-[#0A0A0A]"
            : "border-[#E2D5C4] bg-[#FFFFFF]"
        }`}
      >
        {/* After (base layer) */}
        <Image
          src={afterImage.src}
          alt={afterImage.alt}
          fill
          quality={95}
          sizes="(max-width: 768px) 100vw, 1320px"
          className="object-cover object-top"
          draggable={false}
        />

        {/* Before (clipped overlay) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeImage.src}
            alt={beforeImage.alt}
            fill
            quality={95}
            sizes="(max-width: 768px) 100vw, 1320px"
            className="object-cover object-top"
            draggable={false}
          />
        </div>

        {/* Labels */}
        <span
          className={`pointer-events-none absolute rounded-full border border-[#FFFFFF]/20 bg-[#111111]/90 font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] ${
            compact
              ? "top-2.5 left-2.5 px-2.5 py-0.5 text-[10px]"
              : "top-3 left-3 sm:top-4 sm:left-4 px-3 sm:px-3.5 py-1 text-[10px] sm:text-[11px]"
          }`}
        >
          {beforeLabel}
        </span>
        <span
          className={`pointer-events-none absolute rounded-full bg-[#064EF5] font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] ${
            compact
              ? "top-2.5 right-2.5 px-2.5 py-0.5 text-[10px]"
              : "top-3 right-3 sm:top-4 sm:right-4 px-3 sm:px-3.5 py-1 text-[10px] sm:text-[11px]"
          }`}
        >
          {afterLabel}
        </span>

        {/* Divider & Daydream Signature Handle (touch-none on handle strip only so vertical scroll never hijacks) */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after website versions"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={position}
          onKeyDown={handleKeyDown}
          onPointerDown={handleSliderPointerDown}
          onPointerMove={handleSliderPointerMove}
          onPointerUp={handleSliderPointerUp}
          onPointerCancel={handleSliderPointerUp}
          style={{ left: `${position}%` }}
          className="absolute inset-y-0 -translate-x-1/2 w-12 sm:w-14 flex items-center justify-center touch-none cursor-ew-resize focus-visible:outline-none group"
        >
          <div className="h-full w-[2.5px] bg-[#FFFFFF] shadow-[0_0_0_1px_rgba(17,17,17,0.45)] pointer-events-none" />
          <div
            className={`pointer-events-none absolute flex items-center justify-center rounded-full border-[2.5px] border-[#111111] bg-[#FFFFFF] text-[#111111] shadow-[0_6px_18px_rgba(17,17,17,0.28)] ring-2 ring-[#064EF5] ring-offset-2 ring-offset-transparent transition-transform duration-150 group-hover:scale-105 group-focus-visible:ring-4 ${
              compact ? "h-10 w-10" : "h-11 w-11 sm:h-12 sm:w-12"
            } ${isDragging ? "scale-105" : ""}`}
          >
            <MoveHorizontal
              className={`${compact ? "w-4 h-4" : "w-5 h-5"} text-[#064EF5]`}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Single-pointer & keyboard preset controls */}
      <div
        className={`flex flex-wrap items-center gap-3 ${
          compact ? "justify-center" : "justify-between"
        }`}
      >
        {!compact &&
          (caption ? (
            <p
              className={`text-sm ${
                isDark ? "text-[#B8B2A6]" : "text-[#635F59]"
              }`}
            >
              {caption}
            </p>
          ) : (
            <span />
          ))}
        <div
          role="group"
          aria-label="Quick comparison views"
          className={`inline-flex items-center gap-1 rounded-full border p-1 ${
            isDark
              ? "border-[#2D2A24] bg-[#141414]"
              : "border-[#E2D5C4] bg-[#FAF6F0]"
          }`}
        >
          {[
            { label: beforeLabel, value: 92 },
            { label: "50 / 50", value: 50 },
            { label: afterLabel, value: 8 },
          ].map((preset) => {
            const active = Math.abs(position - preset.value) <= 6;
            return (
              <button
                key={preset.label}
                type="button"
                data-track-action="before_after_preset"
                data-track-label={`Compare: ${preset.label}`}
                onClick={() => setPosition(preset.value)}
                aria-pressed={active}
                className={`rounded-full px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer min-h-[36px] ${
                  active
                    ? isDark
                      ? "bg-[#D4AF6A] text-[#0A0A0A]"
                      : "bg-[#111111] text-[#FFFFFF]"
                    : isDark
                      ? "text-[#D4CFC5] hover:text-[#FFFFFF]"
                      : "text-[#3A3835] hover:text-[#111111]"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
