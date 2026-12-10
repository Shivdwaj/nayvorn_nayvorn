"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, AlertCircle, Send } from "lucide-react";

interface FormValues {
  fullName: string;
  workEmail: string;
  organization: string;
  role: string;
  inquiryType: string;
  message: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: "",
  workEmail: "",
  organization: "",
  role: "",
  inquiryType: "NetrIQ Platform Briefing",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): Partial<Record<keyof FormValues, string>> => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!EMAIL_RE.test(values.workEmail.trim())) {
      next.workEmail = "Please provide a valid work email address.";
    }
    if (values.organization.trim().length < 2) {
      next.organization = "Please enter your organization name.";
    }
    if (!values.inquiryType.trim()) {
      next.inquiryType = "Please choose an inquiry topic.";
    }
    if (values.message.trim().length < 15) {
      next.message =
        "Please include at least 15 characters about your network or security goals.";
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clientErrors = validate();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error || "Unable to submit inquiry. Please verify your details."
        );
        return;
      }

      setSubmittedRef(data.referenceId || "RECEIVED");
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setSubmitError(
        "A network error occurred while submitting your request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="border border-[#8b0d1a]/60 bg-[#080203] p-8 sm:p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#8b0d1a] bg-[#8b0d1a]/25 text-[#fff5e1]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-normal text-[#fff5e1]">
          Inquiry Received
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#9e948d]">
          Thank you for contacting Nayvorn. Our team has logged your inquiry and
          will review your NetrIQ platform questions shortly.
        </p>
        <div className="mt-5 inline-flex items-center border border-[#8b0d1a] bg-[#000000] px-4 py-2 font-mono text-xs text-[#fff5e1]">
          {`REFERENCE ID: ${submittedRef}`}
        </div>
        <div className="mt-7">
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="border border-[#8b0d1a] bg-[#8b0d1a]/25 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#fff5e1] hover:bg-[#8b0d1a]"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#8b0d1a]/55 bg-[#080203] p-6 sm:p-8 space-y-5"
    >
      <div className="border-b border-[#fff5e1]/[0.1] pb-4">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-normal text-[#fff5e1]">
          Contact Nayvorn
        </h2>
        <p className="mt-1 text-sm text-[#9e948d]">
          Share your security architecture goals or request a NetrIQ briefing.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-center gap-2.5 border border-[#d94151] bg-[#8b0d1a]/25 px-4 py-3 text-sm text-[#fff5e1]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-[#d94151]" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#b5a79e]"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={values.fullName}
            onChange={handleChange}
            placeholder="Alex Morgan"
            aria-invalid={Boolean(errors.fullName)}
            className="mt-2 w-full border border-[#fff5e1]/[0.15] bg-[#000000] px-4 py-3 text-sm text-[#fff5e1] placeholder:text-[#635852] focus:border-[#8b0d1a] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-[#d94151]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="workEmail"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#b5a79e]"
          >
            Work Email *
          </label>
          <input
            id="workEmail"
            name="workEmail"
            type="email"
            value={values.workEmail}
            onChange={handleChange}
            placeholder="alex@organization.com"
            aria-invalid={Boolean(errors.workEmail)}
            className="mt-2 w-full border border-[#fff5e1]/[0.15] bg-[#000000] px-4 py-3 text-sm text-[#fff5e1] placeholder:text-[#635852] focus:border-[#8b0d1a] focus:outline-none"
          />
          {errors.workEmail && (
            <p className="mt-1.5 text-xs text-[#d94151]">{errors.workEmail}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="organization"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#b5a79e]"
          >
            Organization *
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            value={values.organization}
            onChange={handleChange}
            placeholder="Organization name"
            aria-invalid={Boolean(errors.organization)}
            className="mt-2 w-full border border-[#fff5e1]/[0.15] bg-[#000000] px-4 py-3 text-sm text-[#fff5e1] placeholder:text-[#635852] focus:border-[#8b0d1a] focus:outline-none"
          />
          {errors.organization && (
            <p className="mt-1.5 text-xs text-[#d94151]">{errors.organization}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="role"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#b5a79e]"
          >
            Role / Team
          </label>
          <input
            id="role"
            name="role"
            type="text"
            value={values.role}
            onChange={handleChange}
            placeholder="e.g., SOC Lead, Network Security"
            className="mt-2 w-full border border-[#fff5e1]/[0.15] bg-[#000000] px-4 py-3 text-sm text-[#fff5e1] placeholder:text-[#635852] focus:border-[#8b0d1a] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="inquiryType"
          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#b5a79e]"
        >
          Inquiry Topic *
        </label>
        <select
          id="inquiryType"
          name="inquiryType"
          value={values.inquiryType}
          onChange={handleChange}
          className="mt-2 w-full border border-[#fff5e1]/[0.15] bg-[#000000] px-4 py-3 text-sm text-[#fff5e1] focus:border-[#8b0d1a] focus:outline-none"
        >
          <option value="NetrIQ Platform Briefing">NetrIQ Platform Briefing</option>
          <option value="Sensor Trust & Telemetry Architecture">
            Sensor Trust &amp; Telemetry Architecture
          </option>
          <option value="ARC & Staged Containment Discussion">
            ARC &amp; Staged Containment Discussion
          </option>
          <option value="SOC / MSSP Partnership Inquiry">
            SOC / MSSP Partnership Inquiry
          </option>
          <option value="Research & Adversarial Testing">
            Research &amp; Adversarial Testing
          </option>
        </select>
        {errors.inquiryType && (
          <p className="mt-1.5 text-xs text-[#d94151]">{errors.inquiryType}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#b5a79e]"
        >
          Project or Environment Context *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          placeholder="Tell us about your network environment, telemetry stack (e.g., Suricata, Zeek), or questions for our team..."
          aria-invalid={Boolean(errors.message)}
          className="mt-2 w-full border border-[#fff5e1]/[0.15] bg-[#000000] px-4 py-3 text-sm text-[#fff5e1] placeholder:text-[#635852] focus:border-[#8b0d1a] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[#d94151]">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2.5 bg-[#fff5e1] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#000000] transition-all hover:bg-[#efe1c6] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Inquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Send Message to Nayvorn</span>
          </>
        )}
      </button>
    </form>
  );
}
