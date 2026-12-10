"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/data/site-content";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function CompanyIntroSection() {
  return (
    <section className="relative border-t border-[#8b0d1a]/40 bg-[#000000] py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid border border-[#8b0d1a]/55 bg-[#080203] lg:grid-cols-12">
          <Reveal className="p-8 sm:p-12 lg:col-span-7 lg:border-r lg:border-[#fff5e1]/[0.1] lg:p-14">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#b5a79e]">
              <span className="h-2 w-2 bg-[#8b0d1a]" />
              <span>ABOUT NAYVORN</span>
            </div>

            <h2 className="mt-5 font-[family-name:var(--font-display)] text-3xl font-normal tracking-[-0.025em] text-[#fff5e1] sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1]">
              Nayvorn. Building the Next Layer of Cyber Defense.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#9e948d] sm:text-lg">
              Nayvorn is a cybersecurity technology company focused on
              developing intelligent, resilient, and autonomous security
              solutions. We build platforms anchored in a clear conviction:
              autonomous defense is only dependable when the telemetry pipeline
              and control plane behind it defend their own integrity.
            </p>

            <div className="mt-9">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 border border-[#8b0d1a] bg-[#8b0d1a] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#fff5e1] transition-all hover:bg-[#fff5e1] hover:text-[#000000]"
              >
                <span>Discover Nayvorn</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="flex flex-col justify-between bg-[#140406] p-8 sm:p-12 lg:col-span-5 lg:p-14"
          >
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d94151]">
                MISSION STATEMENT
              </div>
              <blockquote className="mt-6 font-[family-name:var(--font-display)] text-xl font-normal leading-relaxed text-[#fff5e1] sm:text-2xl">
                &ldquo;{BRAND.mission}&rdquo;
              </blockquote>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-[#fff5e1]/[0.1] pt-5 font-mono text-[11px] tracking-[0.16em] text-[#766d66]">
              <span>NAYVORN</span>
              <span className="text-[#fff5e1]">FLAGSHIP // NETRIQ</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
