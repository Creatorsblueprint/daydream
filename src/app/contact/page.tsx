import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactEnquiryForm } from "@/components/interactive/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Contact Daydream | Start a Project or Collaboration",
  description:
    "Connect with Daydream by CreatorsBlueprint in Dubai, UAE to start a Studio engineering build, explore Technologies products, or discuss Labs research.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact Daydream by CreatorsBlueprint",
    description:
      "Start a project across websites, custom software, AI systems, mobile apps, or emerging technology.",
    url: "/contact/",
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${siteConfig.siteUrl}/contact/` },
    ],
  };

  return (
    <section
      data-track-section="contact_page"
      data-track-label="Contact Page"
      className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-10 pb-16 lg:pt-16 lg:pb-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
              Contact
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04] text-[#111111]">
              What&apos;s your daydream<span className="text-[#064EF5]">?</span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#3A3835]">
              Share a quick overview of what you want to design, engineer, or
              explore. We&apos;ll reply directly to scope the next step.
            </p>
          </div>

          <div className="space-y-4 border-t border-[#E2D5C4] pt-6">
            <div className="flex items-start gap-3">
              <MessageCircle
                className="mt-1 h-5 w-5 shrink-0 text-[#064EF5]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-bold text-[#111111]">
                  Direct Instagram DM
                </p>
                <a
                  href={siteConfig.instagramDmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-[#3A3835] hover:text-[#064EF5] transition-colors"
                >
                  <span>@{siteConfig.instagramHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                className="mt-1 h-5 w-5 shrink-0 text-[#0F9D7A]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-bold text-[#111111]">
                  Dubai, United Arab Emirates
                </p>
                <p className="text-sm text-[#3A3835]">
                  Working across the UAE, Middle East, and worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactEnquiryForm />
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </section>
  );
}
