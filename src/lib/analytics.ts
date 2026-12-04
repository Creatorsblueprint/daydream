"use client";

export type AnalyticsParamValue = string | number | boolean | undefined;
export type AnalyticsParams = Record<string, AnalyticsParamValue>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function sanitizeText(value: string, maxLen = 100): string {
  return value.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

/**
 * Ensures `window.dataLayer` and `window.gtag` exist using standard `arguments`
 * queueing so events fired before gtag.js finishes loading are still processed.
 */
function ensureGtag(): (...args: unknown[]) => void {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
  return window.gtag;
}

/**
 * Safely dispatches a GA4 custom event through window.gtag with sanitized parameters.
 */
export function trackEvent(eventName: string, params: AnalyticsParams = {}): void {
  if (typeof window === "undefined") return;

  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === "") continue;
    cleanParams[key] = typeof value === "string" ? sanitizeText(value) : value;
  }

  const gtag = ensureGtag();
  gtag("event", eventName, cleanParams);
}

/**
 * Finds the nearest section identifier declared via `data-track-section`
 * so every click reports which page subsection it occurred inside.
 */
export function getNearestSectionId(element: Element | null): string {
  const container = element?.closest("[data-track-section]");
  return container?.getAttribute("data-track-section") ?? "global";
}
