"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import type { MediaAsset } from "@/data/projects";

interface BeforeAfterSliderProps {
  beforeImage: MediaAsset;
  afterImage: MediaAsset;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
  initialPosition?: number;
  tone?: "light" | "dark";
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before",
  afterLabel = "After",
  caption,
  initialPosition = 50,
  tone = "light",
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

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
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
    <div className="space-y-4">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative w-full aspect-[16/10] overflow-hidden rounded-2xl border select-none touch-none cursor-ew-resize ${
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
          className="absolute inset-0"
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
        <span className="pointer-events-none absolute top-4 left-4 rounded-full border border-[#FFFFFF]/20 bg-[#111111]/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#064EF5] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
          {afterLabel}
        </span>

        {/* Divider & Daydream Signature Handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after website versions"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={position}
          onKeyDown={handleKeyDown}
          style={{ left: `${position}%` }}
          className="absolute inset-y-0 -translate-x-1/2 flex items-center justify-center focus-visible:outline-none group"
        >
          <div className="h-full w-[2.5px] bg-[#FFFFFF] shadow-[0_0_0_1px_rgba(17,17,17,0.45)]" />
          <div
            className={`absolute flex h-12 w-12 items-center justify-center rounded-full border-[2.5px] border-[#111111] bg-[#FFFFFF] text-[#111111] shadow-[0_6px_18px_rgba(17,17,17,0.28)] ring-2 ring-[#064EF5] ring-offset-2 ring-offset-transparent transition-transform duration-150 group-hover:scale-105 group-focus-visible:ring-4 ${
              isDragging ? "scale-105" : ""
            }`}
          >
            <MoveHorizontal className="w-5 h-5 text-[#064EF5]" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Single-pointer & keyboard preset controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {caption ? (
          <p
            className={`text-sm ${
              isDark ? "text-[#B8B2A6]" : "text-[#635F59]"
            }`}
          >
            {caption}
          </p>
        ) : (
          <span />
        )}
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
                onClick={() => setPosition(preset.value)}
                aria-pressed={active}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer min-h-[36px] ${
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
