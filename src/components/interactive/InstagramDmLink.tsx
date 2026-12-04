"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { bookingConfig, getBookingHref } from "@/config/booking";
import { getNearestSectionId, trackEvent } from "@/lib/analytics";
import {
  DM_COPIED_EVENT,
  type DmCopiedDetail,
} from "@/components/interactive/InstagramDmToast";

interface InstagramDmLinkProps {
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  placement?: string;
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
 * while tracking conversion placement and copying the pre-set intro message.
 */
export function InstagramDmLink({
  children,
  className,
  ariaLabel,
  placement,
  onClick,
}: InstagramDmLinkProps) {
  const href = getBookingHref();
  const pathname = usePathname() || "/";

  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
    onClick?.(event);

    const anchor = event.currentTarget;
    const sectionId = getNearestSectionId(anchor);
    const ctaLabel =
      (anchor.innerText || anchor.textContent || bookingConfig.ctaLabel)
        .replace(/\s+/g, " ")
        .trim();

    trackEvent("dm_cta_click", {
      cta_label: ctaLabel,
      placement: placement ?? sectionId,
      section_id: sectionId,
      page_path: pathname,
      destination_handle: bookingConfig.instagramHandle,
    });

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
      data-track-dm="true"
      data-track-placement={placement}
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
