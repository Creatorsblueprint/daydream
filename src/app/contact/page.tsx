import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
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
    <div
      className="bg-[#060911] text-white"
      style={{
        backgroundImage:
          "radial-gradient(85% 42% at 88% 0%, rgba(6, 78, 245, 0.24) 0%, rgba(37, 99, 235, 0.08) 38%, rgba(6, 9, 17, 0) 72%)",
      }}
    >
      <section
        data-track-section="contact_page"
        data-track-label="Contact Page"
        className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-14 pb-20 lg:pt-20 lg:pb-28"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Rail: Grok / Fiasco style routed channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#60A5FA]">
                Contact
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04] text-white">
                What&apos;s your daydream<span className="text-[#064EF5]">?</span>
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-white/70">
                Share a quick overview of what you want to design, engineer, or
                explore. We reply directly to scope the next step.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-7 sm:grid-cols-2 lg:grid-cols-1">
              <div className="border-l border-white/15 pl-4 space-y-1.5">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#60A5FA]">
                  Commercial Builds · Studio
                </p>
                <p className="text-sm font-semibold text-white">
                  Websites, apps, AI systems &amp; software
                </p>
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-1 text-xs font-medium text-white/60 hover:text-white transition-colors"
                >
                  <span>Explore Studio capabilities</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="border-l border-white/15 pl-4 space-y-1.5">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#34D399]">
                  Software Products · Technologies
                </p>
                <p className="text-sm font-semibold text-white">
                  CB Studio &amp; Creati AI
                </p>
                <a
                  href="https://cbstudio.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-white/60 hover:text-[#34D399] transition-colors"
                >
                  <span>cbstudio.me</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="border-l border-white/15 pl-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/55">
                  <MessageCircle className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                  <span>Direct DM</span>
                </div>
                <a
                  href={siteConfig.instagramDmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-white hover:text-[#60A5FA] transition-colors"
                >
                  <span>@{siteConfig.instagramHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="border-l border-white/15 pl-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/55">
                  <MapPin className="w-3.5 h-3.5 text-[#C4B5FD]" aria-hidden="true" />
                  <span>Location</span>
                </div>
                <p className="text-sm font-semibold text-white">
                  Dubai, United Arab Emirates
                </p>
                <p className="text-xs text-white/60">
                  Working across the UAE, Middle East, and worldwide.
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel: Hex / Fiasco dark recessed brief composer */}
          <div className="lg:col-span-7">
            <ContactEnquiryForm />
          </div>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </section>
    </div>
  );
}
