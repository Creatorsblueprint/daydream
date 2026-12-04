import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight, CalendarCheck2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { bookingConfig, isExternalBookingConfigured } from "@/config/booking";
import { BookingForm } from "@/components/interactive/BookingForm";

export const metadata: Metadata = {
  title: "Book a Meeting",
  description:
    "Schedule a consultation with Daydream by CreatorsBlueprint to discuss your website, app, custom software, or AI project.",
  alternates: {
    canonical: "/book/",
  },
  openGraph: {
    title: `Book a Meeting | ${siteConfig.fullName}`,
    description:
      "Schedule a consultation with Daydream by CreatorsBlueprint to discuss your website, app, custom software, or AI project.",
    url: "/book/",
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Book a Consultation — Daydream by CreatorsBlueprint",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Book a Meeting | ${siteConfig.fullName}`,
    description:
      "Schedule a consultation with Daydream by CreatorsBlueprint to discuss your website, app, custom software, or AI project.",
    images: [siteConfig.ogImage],
  },
};

export default function BookPage() {
  const externalConfigured = isExternalBookingConfigured();

  return (
    <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-10 pb-20 lg:pt-14 lg:pb-28">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
            Book a Consultation
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04] text-[#111111]">
            What&apos;s your daydream?
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#3A3835]">
            Tell us what you are building, redesigning, or automating. We keep
            introductory calls focused on scope, technical approach, and how we
            can get you to launch cleanly.
          </p>

          <div className="rounded-2xl border border-[#E2D5C4] bg-[#FAF6F0] p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8EFFD] text-[#064EF5]">
                <CalendarCheck2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-[#111111]">
                  {bookingConfig.sessionDurationLabel}
                </p>
                <p className="text-xs text-[#635F59]">
                  Direct with Daydream product & engineering leads
                </p>
              </div>
            </div>

            <ul className="space-y-2 border-t border-[#E2D5C4] pt-4 text-sm text-[#3A3835]">
              <li>1. Review your goals, product requirements, and constraints</li>
              <li>2. Align on architecture, design direction, and timeline</li>
              <li>3. Receive a clear, actionable build plan</li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          {externalConfigured && bookingConfig.externalBookingUrl ? (
            <div className="rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-8 sm:p-10 space-y-6">
              <h2 className="font-display text-2xl font-bold text-[#111111]">
                Choose a meeting time
              </h2>
              <p className="text-[15px] leading-relaxed text-[#3A3835]">
                Our live booking calendar is ready. Open the scheduler to select
                a slot that suits your timezone.
              </p>
              <a
                href={bookingConfig.externalBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#064EF5] px-7 py-3.5 text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#043ED1] transition-colors min-h-[48px]"
              >
                <span>Open booking calendar</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <BookingForm />
          )}
        </div>
      </div>
    </section>
  );
}
