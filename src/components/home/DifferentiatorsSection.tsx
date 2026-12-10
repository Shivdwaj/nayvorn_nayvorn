"use client";

import React from "react";
import { DIFFERENTIATORS } from "@/data/site-content";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function DifferentiatorsSection() {
  return (
    <section className="relative border-t border-[#8b0d1a]/40 bg-[#000000] py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="WHY NETRIQ"
          title="Detection Is Only the Beginning."
          description="Trustworthy defense requires verifying telemetry at its source, governing autonomous actions with precision, protecting the security platform itself, and testing resilience continuously."
        />

        <div className="mt-10 grid border border-[#8b0d1a]/50 md:grid-cols-2 xl:grid-cols-4">
          {DIFFERENTIATORS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06} className="h-full">
              <article className="group relative flex h-full flex-col justify-between border-b border-[#fff5e1]/[0.1] bg-[#080203] p-7 transition-colors hover:bg-[#1a0508] md:border-r xl:border-b-0 last:border-r-0">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#8b0d1a] opacity-0 transition-opacity group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#766d66]">
                    <span className="text-[#d94151]">{`0${idx + 1} // PILLAR`}</span>
                    <span className="h-1.5 w-1.5 bg-[#8b0d1a] group-hover:bg-[#fff5e1]" />
                  </div>

                  <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#fff5e1]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#b5a79e]">
                    {item.headline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#9e948d]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 space-y-3 border-t border-[#fff5e1]/[0.08] pt-5">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#766d66]">
                      Conventional Gap
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#8a7f78]">
                      {item.contrast}
                    </p>
                  </div>
                  <div className="border-l-2 border-[#8b0d1a] pl-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#fff5e1]">
                      NetrIQ Approach
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#b5a79e]">
                      {item.advantage}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
