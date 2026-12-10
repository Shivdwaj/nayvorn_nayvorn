import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#fff5e1]/[0.1] bg-[#000000] pt-32 pb-20 lg:pt-40 lg:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-trace-grid opacity-60"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <path
          d="M0,220 C420,90 880,250 1440,80"
          fill="none"
          stroke="#8b0d1a"
          strokeWidth="1.5"
          strokeOpacity="0.8"
        />
      </svg>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#b5a79e]">
            <span className="h-2 w-2 bg-[#8b0d1a]" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-normal tracking-[-0.03em] text-[#fff5e1] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
            {title}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-[#9e948d] sm:text-lg">
            {description}
          </p>

          {(primaryCta || secondaryCta) && (
            <div className="mt-9 flex flex-wrap gap-4">
              {primaryCta && (
                <Link
                  href={primaryCta.href}
                  className="inline-flex items-center gap-3 bg-[#fff5e1] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#000000] transition-all hover:bg-[#efe1c6]"
                >
                  <span>{primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center border border-[#8b0d1a] bg-[#8b0d1a]/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#fff5e1] transition-colors hover:bg-[#8b0d1a]"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
