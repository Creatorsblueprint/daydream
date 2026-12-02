"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { bookingConfig } from "@/config/booking";

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  brief?: string;
}

export function BookingForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<string>(
    bookingConfig.projectTypes[0]
  );
  const [brief, setBrief] = useState("");
  const [budget, setBudget] = useState<string>(bookingConfig.budgetRanges[0]);
  const [timeline, setTimeline] = useState<string>(
    bookingConfig.timelineOptions[0]
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!projectType.trim()) next.projectType = "Please choose a project type.";
    if (brief.trim().length < 12) {
      next.brief =
        "Please share a brief description (at least 12 characters) so we can prepare for the call.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-7 sm:p-10 space-y-5"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EFFD] text-[#064EF5]">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-[#111111]">
            Consultation brief captured
          </h2>
          <p className="text-[15px] leading-relaxed text-[#3A3835]">
            Thank you, <span className="font-semibold text-[#111111]">{name}</span>.
            Your enquiry for{" "}
            <span className="font-semibold text-[#111111]">{projectType}</span>{" "}
            is validated and ready.
          </p>
        </div>

        <div className="rounded-xl border border-[#E2D5C4] bg-[#FAF6F0] p-4 text-sm text-[#3A3835]">
          <p className="font-semibold text-[#111111]">
            Launch configuration notice
          </p>
          <p className="mt-1 leading-relaxed">
            Direct calendar scheduling is pending the final{" "}
            <code className="rounded bg-[#EFE5D8] px-1.5 py-0.5 text-xs font-semibold text-[#111111]">
              NEXT_PUBLIC_BOOKING_URL
            </code>{" "}
            connection (see{" "}
            <code className="rounded bg-[#EFE5D8] px-1.5 py-0.5 text-xs font-semibold text-[#111111]">
              src/config/booking.ts
            </code>
            ). Once linked, this action connects straight to live meeting slots.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setBrief("");
          }}
          className="inline-flex items-center gap-2 rounded-full border border-[#111111] px-5 py-2.5 text-sm font-semibold text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer min-h-[44px]"
        >
          Submit another brief
        </button>
      </div>
    );
  }

  const errorEntries = Object.entries(errors).filter(
    (entry): entry is [keyof FormErrors, string] => Boolean(entry[1])
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-6 sm:p-9 space-y-6"
    >
      {errorEntries.length > 0 && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-xl border border-[#B91C1C]/30 bg-[#FEF2F2] p-4 text-sm text-[#991B1B]"
        >
          <div className="flex items-center gap-2 font-semibold">
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Please check the following before continuing:</span>
          </div>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            {errorEntries.map(([field, message]) => (
              <li key={field}>
                <a href={`#field-${field}`} className="underline">
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="field-name"
            className="block text-sm font-semibold text-[#111111]"
          >
            Name <span className="text-[#064EF5]">*</span>
          </label>
          <input
            id="field-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            placeholder="Your full name"
            className="w-full rounded-xl border border-[#E2D5C4] bg-[#FAF6F0] px-4 py-3 text-[15px] text-[#111111] placeholder:text-[#635F59] focus:border-[#064EF5] focus:bg-[#FFFFFF] focus:outline-none min-h-[46px]"
          />
          {errors.name && (
            <p id="error-name" className="text-xs font-medium text-[#B91C1C]">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="field-email"
            className="block text-sm font-semibold text-[#111111]"
          >
            Email <span className="text-[#064EF5]">*</span>
          </label>
          <input
            id="field-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-[#E2D5C4] bg-[#FAF6F0] px-4 py-3 text-[15px] text-[#111111] placeholder:text-[#635F59] focus:border-[#064EF5] focus:bg-[#FFFFFF] focus:outline-none min-h-[46px]"
          />
          {errors.email && (
            <p id="error-email" className="text-xs font-medium text-[#B91C1C]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="field-projectType"
          className="block text-sm font-semibold text-[#111111]"
        >
          Project type <span className="text-[#064EF5]">*</span>
        </label>
        <select
          id="field-projectType"
          name="projectType"
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          className="w-full rounded-xl border border-[#E2D5C4] bg-[#FAF6F0] px-4 py-3 text-[15px] text-[#111111] focus:border-[#064EF5] focus:bg-[#FFFFFF] focus:outline-none min-h-[46px]"
        >
          {bookingConfig.projectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="field-brief"
          className="block text-sm font-semibold text-[#111111]"
        >
          Brief description <span className="text-[#064EF5]">*</span>
        </label>
        <textarea
          id="field-brief"
          name="brief"
          rows={4}
          required
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          aria-invalid={Boolean(errors.brief)}
          aria-describedby={errors.brief ? "error-brief" : undefined}
          placeholder="What are you looking to build, redesign, or automate?"
          className="w-full rounded-xl border border-[#E2D5C4] bg-[#FAF6F0] px-4 py-3 text-[15px] text-[#111111] placeholder:text-[#635F59] focus:border-[#064EF5] focus:bg-[#FFFFFF] focus:outline-none"
        />
        {errors.brief && (
          <p id="error-brief" className="text-xs font-medium text-[#B91C1C]">
            {errors.brief}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="field-budget"
            className="block text-sm font-semibold text-[#111111]"
          >
            Budget <span className="text-xs font-normal text-[#635F59]">(optional)</span>
          </label>
          <select
            id="field-budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl border border-[#E2D5C4] bg-[#FAF6F0] px-4 py-3 text-[15px] text-[#111111] focus:border-[#064EF5] focus:bg-[#FFFFFF] focus:outline-none min-h-[46px]"
          >
            {bookingConfig.budgetRanges.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="field-timeline"
            className="block text-sm font-semibold text-[#111111]"
          >
            Timeline <span className="text-xs font-normal text-[#635F59]">(optional)</span>
          </label>
          <select
            id="field-timeline"
            name="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full rounded-xl border border-[#E2D5C4] bg-[#FAF6F0] px-4 py-3 text-[15px] text-[#111111] focus:border-[#064EF5] focus:bg-[#FFFFFF] focus:outline-none min-h-[46px]"
          >
            {bookingConfig.timelineOptions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors cursor-pointer min-h-[48px]"
        >
          <span>Request consultation</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
