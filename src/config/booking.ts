export interface BookingConfig {
  /**
   * External scheduler URL (e.g. Cal.com or Calendly).
   * Remains null until provided — all CTAs route to /book with an interactive
   * consultation request form and clearly flagged launch configuration.
   */
  externalBookingUrl: string | null;
  ctaLabel: string;
  secondaryCtaLabel: string;
  sessionDurationLabel: string;
  projectTypes: readonly string[];
  budgetRanges: readonly string[];
  timelineOptions: readonly string[];
}

export const bookingConfig: BookingConfig = {
  externalBookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? null,
  ctaLabel: "Book a meeting",
  secondaryCtaLabel: "Explore our work",
  sessionDurationLabel: "30-minute discovery & scoping session",
  projectTypes: [
    "Website & Brand Experience",
    "Web or Mobile Application",
    "Custom Software / SaaS",
    "AI & Automation Workflow",
    "Website Redesign & SEO",
  ],
  budgetRanges: [
    "Prefer to discuss on call",
    "Under $10k",
    "$10k – $25k",
    "$25k – $50k",
    "$50k+",
  ],
  timelineOptions: [
    "Flexible",
    "Within 4 weeks",
    "1 – 3 months",
    "3+ months",
  ],
};

export function getBookingHref(): string {
  return bookingConfig.externalBookingUrl ?? "/book";
}

export function isExternalBookingConfigured(): boolean {
  return Boolean(bookingConfig.externalBookingUrl);
}
