"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { siteConfig } from "@/config/site";
import { getNearestSectionId, trackEvent } from "@/lib/analytics";

function getDeviceType(width: number): "mobile" | "tablet" | "desktop" {
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

function classifyOutboundHost(host: string): string {
  if (host.includes("cbstudio.me")) return "cb_studio_referral";
  if (host.includes("instagram.com")) return "instagram_profile";
  if (host.includes("creatorsblueprint.io")) return "parent_studio";
  return "external_product";
}

function deriveElementLabel(el: HTMLElement): string {
  const explicit = el.getAttribute("data-track-label");
  if (explicit) return explicit;
  const aria = el.getAttribute("aria-label");
  if (aria) return aria;
  const title = el.getAttribute("title");
  if (title) return title;
  return (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
}

/**
 * Initializes Google Analytics 4 (gtag.js) and automatically tracks:
 * - Visitor acquisition / landing context (referrer, UTMs, device type)
 * - Client-side Next.js page views across routes
 * - Page & project sub-section visibility via IntersectionObserver
 * - Scroll depth milestones (25%, 50%, 75%, 90%)
 * - Navigation, project case study, outbound, and interactive UI clicks
 */
export function AnalyticsSlot() {
  const id = siteConfig.analytics.measurementId;
  const pathname = usePathname() || "/";
  const initialPathRef = useRef<string | null>(null);
  const landingTrackedRef = useRef(false);

  // Track initial visitor acquisition context once per session.
  useEffect(() => {
    if (!id || landingTrackedRef.current) return;
    landingTrackedRef.current = true;

    try {
      const storageKey = "daydream_ga_session_started";
      if (window.sessionStorage.getItem(storageKey)) return;
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // Proceed even if sessionStorage is restricted.
    }

    const params = new URLSearchParams(window.location.search);
    let referrerHost = "(direct)";
    if (document.referrer) {
      try {
        referrerHost = new URL(document.referrer).hostname || document.referrer;
      } catch {
        referrerHost = document.referrer;
      }
    }

    trackEvent("visitor_landing", {
      landing_path: pathname,
      referrer: document.referrer || "(direct)",
      referrer_host: referrerHost,
      utm_source: params.get("utm_source") ?? undefined,
      utm_medium: params.get("utm_medium") ?? undefined,
      utm_campaign: params.get("utm_campaign") ?? undefined,
      utm_content: params.get("utm_content") ?? undefined,
      utm_term: params.get("utm_term") ?? undefined,
      device_type: getDeviceType(window.innerWidth),
      viewport_size: `${window.innerWidth}x${window.innerHeight}`,
    });
  }, [id, pathname]);

  // Track client-side route transitions without duplicating the initial config page_view.
  useEffect(() => {
    if (!id) return;
    if (initialPathRef.current === null) {
      initialPathRef.current = pathname;
      return;
    }
    if (initialPathRef.current === pathname) return;
    initialPathRef.current = pathname;

    trackEvent("page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });

    // Dedicated division & project view events
    const normalized = pathname.replace(/\/+$/, "") || "/";
    if (
      normalized === "/studio" ||
      normalized === "/technologies" ||
      normalized === "/labs"
    ) {
      trackEvent("division_view", {
        division: normalized.slice(1),
        page_path: pathname,
      });
    } else if (normalized.startsWith("/work/")) {
      const slug = normalized.replace("/work/", "");
      if (slug) {
        trackEvent("project_view", {
          project_slug: slug,
          page_path: pathname,
        });
      }
    }
  }, [id, pathname]);

  // Observe visible sub-sections and scroll depth milestones on each route.
  useEffect(() => {
    if (!id) return;

    const seenSections = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const rect = entry.boundingClientRect;
          if (rect.width === 0 || rect.height === 0) continue;

          const el = entry.target as HTMLElement;
          const sectionId = el.getAttribute("data-track-section");
          if (!sectionId || seenSections.has(sectionId)) continue;

          seenSections.add(sectionId);
          trackEvent("section_view", {
            section_id: sectionId,
            section_label: el.getAttribute("data-track-label") ?? sectionId,
            page_path: pathname,
          });
          observer.unobserve(el);
        }
      },
      { threshold: [0.15, 0.35], rootMargin: "0px 0px -10% 0px" }
    );

    const targets = document.querySelectorAll("[data-track-section]");
    targets.forEach((el) => observer.observe(el));

    const milestones = [25, 50, 75, 90];
    const reached = new Set<number>();
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const pct = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
      for (const m of milestones) {
        if (pct >= m && !reached.has(m)) {
          reached.add(m);
          trackEvent("scroll_milestone", {
            percent_scrolled: m,
            page_path: pathname,
          });
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [id, pathname]);

  // Delegated global click tracker across all links and interactive buttons.
  useEffect(() => {
    if (!id) return;

    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target) return;

      const interactive = target.closest("a, button");
      if (!interactive) return;

      // InstagramDmLink emits its dedicated `dm_cta_click` Key Event directly.
      if (interactive.getAttribute("data-track-dm") === "true") return;

      const sectionId = getNearestSectionId(interactive);
      const label = deriveElementLabel(interactive as HTMLElement);

      if (interactive.tagName === "A") {
        const anchor = interactive as HTMLAnchorElement;
        const rawHref = anchor.getAttribute("href") ?? "";
        if (!rawHref) return;

        // Hash anchor or internal navigation
        if (rawHref.startsWith("/") || rawHref.startsWith("#")) {
          const cleanPath = rawHref.split("#")[0] || "/";
          const workMatch = cleanPath.match(/^\/work\/([^/]+)\/?$/);

          if (workMatch) {
            trackEvent("project_click", {
              project_slug: workMatch[1],
              link_text: label || workMatch[1],
              section_id: sectionId,
              page_path: pathname,
            });
          } else {
            trackEvent("nav_click", {
              target_path: rawHref,
              link_text: label || rawHref,
              section_id: sectionId,
              page_path: pathname,
            });
          }
          return;
        }

        // External outbound link
        if (/^https?:\/\//i.test(rawHref)) {
          try {
            const url = new URL(rawHref);
            if (url.hostname === window.location.hostname) {
              trackEvent("nav_click", {
                target_path: url.pathname + url.hash,
                link_text: label || url.pathname,
                section_id: sectionId,
                page_path: pathname,
              });
            } else {
              const linkType = classifyOutboundHost(url.hostname);
              if (linkType === "cb_studio_referral") {
                trackEvent("cb_studio_referral", {
                  destination_url: rawHref,
                  link_text: label || url.hostname,
                  section_id: sectionId,
                  page_path: pathname,
                });
              } else if (linkType === "external_product") {
                trackEvent("external_product_visit", {
                  destination_host: url.hostname,
                  destination_url: rawHref,
                  link_text: label || url.hostname,
                  section_id: sectionId,
                  page_path: pathname,
                });
              }
              trackEvent("outbound_click", {
                destination_host: url.hostname,
                destination_url: rawHref,
                link_text: label || url.hostname,
                link_type: linkType,
                section_id: sectionId,
                page_path: pathname,
              });
            }
          } catch {
            // Ignore malformed URLs.
          }
          return;
        }
      }

      if (interactive.tagName === "BUTTON") {
        const actionName =
          interactive.getAttribute("data-track-action") ?? "button_click";
        trackEvent("ui_click", {
          action_name: actionName,
          element_label: label || "button",
          section_id: sectionId,
          page_path: pathname,
        });
      }
    };

    document.addEventListener("click", handleDocumentClick, true);
    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
    };
  }, [id, pathname]);

  if (!id) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="daydream-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = window.gtag || function gtag(){dataLayer.push(arguments);};
          gtag('js', new Date());
          gtag('config', '${id}', {
            page_path: window.location.pathname,
            anonymize_ip: true
          });
        `}
      </Script>
    </>
  );
}
