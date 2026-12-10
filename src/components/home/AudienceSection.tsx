"use client";

import React from "react";
import { AUDIENCE_USE_CASES } from "@/data/site-content";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function AudienceSection() {
  return (
    <section
      id="solutions"
      className="relative border-t border-[#8b0d1a]/40 bg-[#080203] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="WHO NETRIQ SERVES"
          title="Built for Organizations That Take Security Seriously."
          description="Whether protecting a lean operational environment or governing complex multi-segment networks, NetrIQ adapts to teams that require trustworthy telemetry and controlled defense."
        />

        <div className="mt-10 grid border border-[#8b0d1a]/50 md:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE_USE_CASES.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 0.05} className="h-full">
              <article className="group relative flex h-full flex-col justify-between border-b border-[#fff5e1]/[0.1] bg-[#000000]/95 p-7 transition-colors hover:bg-[#1a0508] md:border-r">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#8b0d1a] opacity-0 transition-opacity group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#d94151]">
                    <span>{item.segment}</span>
                    <span className="text-[#766d66]">{`0${idx + 1}`}</span>
                  </div>

                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#fff5e1]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9e948d]">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-7 space-y-2.5 border-t border-[#fff5e1]/[0.08] pt-5">
                  {item.focusAreas.map((focus) => (
                    <li
                      key={focus}
                      className="flex items-start gap-2.5 text-xs text-[#b5a79e]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#8b0d1a]" />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
