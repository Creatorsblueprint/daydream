"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { bookingConfig } from "@/config/booking";

export const DM_COPIED_EVENT = "daydream:dm-copied";

export interface DmCopiedDetail {
  message: string;
}

/**
 * Floating notification shown when a visitor clicks an Instagram DM CTA,
 * confirming that the pre-set intro message is on their clipboard ready to paste.
 */
export function InstagramDmToast() {
  const [visible, setVisible] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(bookingConfig.dmMessage);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleCopied = (event: Event) => {
      const custom = event as CustomEvent<DmCopiedDetail>;
      if (custom.detail?.message) {
        setCopiedMessage(custom.detail.message);
      }
      setVisible(true);

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setVisible(false);
        timerRef.current = null;
      }, 5500);
    };

    window.addEventListener(DM_COPIED_EVENT, handleCopied);
    return () => {
      window.removeEventListener(DM_COPIED_EVENT, handleCopied);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 z-[90] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 sm:left-auto sm:right-6 sm:bottom-6 sm:translate-x-0"
    >
      <div className="flex items-start gap-3 rounded-2xl border border-[#2D2A26] bg-[#111111] px-4 py-3.5 text-[#F7F1E7] shadow-2xl">
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#064EF5] text-[#FFFFFF]">
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-[13.5px] font-semibold leading-snug text-[#FFFFFF]">
            Message copied — paste &amp; send to @{bookingConfig.instagramHandle}
          </p>
          <p className="truncate text-[12px] text-[#B8B0A6]">
            &ldquo;{copiedMessage}&rdquo;
          </p>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss notification"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#B8B0A6] hover:bg-[#1E1D1B] hover:text-[#FFFFFF] transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
