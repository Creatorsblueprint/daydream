"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { siteConfig } from "@/config/site";
import { divisions, type DivisionId } from "@/config/divisions";
import { trackEvent } from "@/lib/analytics";

const CAPABILITIES = [
  "Branded Website",
  "Custom Software / SaaS",
  "AI System / Automation",
  "Mobile Application",
  "Digital Growth & SEO",
  "Research / Labs Collaboration",
] as const;

export function ContactEnquiryForm() {
  const [division, setDivision] = useState<DivisionId>("studio");
  const [capability, setCapability] = useState<string>(CAPABILITIES[0]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);

  const briefText = [
    `Hi Daydream! I'd like to discuss a ${division.toUpperCase()} enquiry.`,
    name ? `Name: ${name}` : null,
    company ? `Company: ${company}` : null,
    `Focus: ${capability}`,
    details ? `Project: ${details}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      trackEvent("enquiry_submit", {
        division,
        capability,
        method: "copy_brief",
      });
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
    } catch {
      // ignore
    }
    trackEvent("enquiry_submit", {
      division,
      capability,
      method: "instagram_dm_handoff",
    });
    window.open(siteConfig.instagramDmUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[24px] lg:rounded-[28px] border border-[#E2D5C4] bg-[#FFFFFF] p-6 sm:p-9 space-y-6 text-[#111111] shadow-[0_18px_45px_-28px_rgba(17,17,17,0.14)]"
    >
      <div className="space-y-1.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#064EF5]">
          Project Brief Composer
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#111111]">
          Tell us what you&apos;re building.
        </h2>
        <p className="text-sm text-[#635F59]">
          Submitting copies your structured brief to your clipboard and opens a
          direct DM with @{siteConfig.instagramHandle}.
        </p>
      </div>

      {/* Division Selector */}
      <div className="space-y-2">
        <label className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#635F59]">
          Division
        </label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {divisions.map((div) => {
            const active = division === div.id;
            return (
              <button
                key={div.id}
                type="button"
                onClick={() => setDivision(div.id)}
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-[#111111] bg-[#111111] text-white"
                    : "border-[#E2D5C4] bg-[#FAF6F0] text-[#3A3835] hover:border-[#111111]/40 hover:text-[#111111]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: div.accent }}
                />
                <span>{div.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Capability */}
      <div className="space-y-2">
        <label
          htmlFor="enquiry-capability"
          className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#635F59]"
        >
          Primary Focus
        </label>
        <select
          id="enquiry-capability"
          value={capability}
          onChange={(e) => setCapability(e.target.value)}
          className="w-full rounded-xl border border-[#E2D5C4] bg-[#FAF6F0] px-4 py-3 text-[15px] text-[#111111] focus:border-[#064EF5] focus-visible:ring-2 focus-visible:ring-[#064EF5]/30"
        >
          {CAPABILITIES.map((c) => (
            <option key={c} value={c} className="bg-[#FFFFFF] text-[#111111]">
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-name"
            className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#635F59]"
          >
            Your Name
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="w-full rounded-xl border border-[#E2D5C4] bg-[#FAF6F0] px-4 py-3 text-[15px] text-[#111111] placeholder:text-[#635F59]/60 focus:border-[#064EF5] focus-visible:ring-2 focus-visible:ring-[#064EF5]/30"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-company"
            className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#635F59]"
          >
            Company / Brand
          </label>
          <input
            id="enquiry-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional"
            className="w-full rounded-xl border border-[#E2D5C4] bg-[#FAF6F0] px-4 py-3 text-[15px] text-[#111111] placeholder:text-[#635F59]/60 focus:border-[#064EF5] focus-visible:ring-2 focus-visible:ring-[#064EF5]/30"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="enquiry-details"
          className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#635F59]"
        >
          Project Summary
        </label>
        <textarea
          id="enquiry-details"
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="What are you looking to design, build, or explore?"
          className="w-full rounded-xl border border-[#E2D5C4] bg-[#FAF6F0] px-4 py-3 text-[15px] text-[#111111] placeholder:text-[#635F59]/60 focus:border-[#064EF5] focus-visible:ring-2 focus-visible:ring-[#064EF5]/30 resize-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          data-track-action="contact_form_submit"
          className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#111111] px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-[#064EF5] transition-colors cursor-pointer min-h-[50px]"
        >
          <span>Copy Brief &amp; Open DM</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E2D5C4] bg-[#FAF6F0] px-5 py-3.5 text-[14px] font-semibold text-[#111111] hover:border-[#111111]/40 transition-colors cursor-pointer min-h-[50px]"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#0F9D7A]" aria-hidden="true" />
              <span>Brief copied</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span>Copy brief</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
