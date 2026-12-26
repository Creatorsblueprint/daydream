import React from "react";

interface LaptopMockupProps {
  children: React.ReactNode;
  className?: string;
  screenClassName?: string;
  tone?: "light" | "dark";
}

/**
 * Clean minimal hardware laptop frame (bezel + subtle camera dot + aluminum deck),
 * replacing browser-dot chrome for cleaner editorial product presentation.
 */
export function LaptopMockup({
  children,
  className = "",
  screenClassName = "",
  tone = "light",
}: LaptopMockupProps) {
  const isDark = tone === "dark";

  return (
    <div className={`relative w-full ${className}`}>
      {/* Laptop Screen Lid */}
      <div
        className={`relative mx-auto w-[94%] rounded-t-[14px] sm:rounded-t-[18px] border-[5px] sm:border-[8px] border-[#17171B] bg-[#0B0B0D] pt-2.5 sm:pt-3 px-0.5 pb-0.5 shadow-[0_24px_55px_rgba(10,12,20,0.28)] ${
          isDark ? "ring-1 ring-[#FFFFFF]/15" : "ring-1 ring-[#111111]/10"
        }`}
      >
        {/* Subtle centered camera lens */}
        <div
          aria-hidden="true"
          className="absolute top-1 sm:top-1.5 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#2C2C34]"
        />

        {/* Screen viewport */}
        <div
          className={`relative overflow-hidden rounded-[6px] sm:rounded-[8px] bg-[#FFFFFF] ${screenClassName}`}
        >
          {children}
        </div>
      </div>

      {/* Sleek Aluminum Laptop Base Deck */}
      <div className="relative mx-auto w-full h-[10px] sm:h-[13px] rounded-b-[10px] bg-gradient-to-b from-[#E5E5EA] via-[#D4D4DC] to-[#A6A6B0] shadow-[0_8px_18px_rgba(17,17,17,0.18)]">
        <div
          aria-hidden="true"
          className="mx-auto h-[3px] sm:h-[4px] w-[16%] rounded-b-full bg-[#B4B4BE]"
        />
      </div>
    </div>
  );
}

interface PhoneMockupProps {
  children: React.ReactNode;
  className?: string;
  screenClassName?: string;
  tone?: "light" | "dark";
  showDynamicIsland?: boolean;
}

/**
 * Clean hardware iPhone frame with subtle Dynamic Island pill.
 */
export function PhoneMockup({
  children,
  className = "",
  screenClassName = "",
  tone = "light",
  showDynamicIsland = true,
}: PhoneMockupProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={`relative overflow-hidden rounded-[24px] sm:rounded-[30px] border-[4px] sm:border-[6px] border-[#17171B] bg-[#0B0B0D] p-1 shadow-[0_20px_45px_rgba(10,12,20,0.34)] ${
        isDark ? "ring-1 ring-[#FFFFFF]/15" : "ring-1 ring-[#111111]/12"
      } ${className}`}
    >
      {/* Dynamic Island (skipped when screen image already includes native iOS status bar) */}
      {showDynamicIsland && (
        <div
          aria-hidden="true"
          className="mx-auto mt-0.5 mb-1 h-[5px] w-[28%] rounded-full bg-[#1F1F26]"
        />
      )}
      <div
        className={`relative overflow-hidden rounded-[18px] sm:rounded-[22px] bg-[#FFFFFF] ${screenClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
