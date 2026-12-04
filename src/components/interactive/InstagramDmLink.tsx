"use client";

import React from "react";
import { bookingConfig, getBookingHref } from "@/config/booking";
import {
  DM_COPIED_EVENT,
  type DmCopiedDetail,
} from "@/components/interactive/InstagramDmToast";

interface InstagramDmLinkProps {
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

function copyTextSynchronously(text: string): boolean {
  try {
    const active = document.activeElement as HTMLElement | null;
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.width = "1px";
    textarea.style.height = "1px";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    active?.focus?.({ preventScroll: true });
    return ok;
  } catch {
    return false;
  }
}

/**
 * Primary booking/contact CTA anchor routing straight to Daydream's Instagram DM
 * while copying a pre-set intro message so the visitor can paste and send immediately.
 */
export function InstagramDmLink({
  children,
  className,
  ariaLabel,
  onClick,
}: InstagramDmLinkProps) {
  const href = getBookingHref();

  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
    onClick?.(event);

    const message = bookingConfig.dmMessage;
    let notified = false;
    const notifyCopied = () => {
      if (notified) return;
      notified = true;
      window.dispatchEvent(
        new CustomEvent<DmCopiedDetail>(DM_COPIED_EVENT, {
          detail: { message },
        })
      );
    };

    // Copy synchronously inside the click gesture before the new tab takes focus.
    if (typeof document !== "undefined" && copyTextSynchronously(message)) {
      notifyCopied();
    }

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(message)
        .then(notifyCopied)
        .catch(() => {});
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
