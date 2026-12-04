import { siteConfig } from "@/config/site";

export interface BookingConfig {
  /**
   * Direct contact / booking destination URL.
   * Defaults to Daydream's Instagram DM thread (@daydream.bycb).
   */
  externalBookingUrl: string;
  instagramHandle: string;
  ctaLabel: string;
  mobileStickyCtaLabel: string;
  secondaryCtaLabel: string;
  dmMessage: string;
}

export const bookingConfig: BookingConfig = {
  externalBookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL ?? siteConfig.instagramDmUrl,
  instagramHandle: siteConfig.instagramHandle,
  ctaLabel: "DM us to start",
  mobileStickyCtaLabel: "DM us",
  secondaryCtaLabel: "Explore our work",
  dmMessage: "Hey Daydream! I'd love to chat about building a project with you.",
};

export function getBookingHref(): string {
  return bookingConfig.externalBookingUrl;
}

export function isExternalBookingConfigured(): boolean {
  return /^https?:\/\//i.test(bookingConfig.externalBookingUrl);
}
