"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROBLEM_CHALLENGES } from "@/data/site-content";
import { SectionHeading } from "@/components/ui/MotionPrimitives";

export function ProblemSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = PROBLEM_CHALLENGES[activeIndex];

  return (
    <section className="relative border-t border-[#8b0d1a]/40 bg-[#080203] py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Editorial + Trace Schematic Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="THE CHALLENGE"
              title="Modern Threats Demand More Than Traditional Detection."
              description="Raising an alert is insufficient when east-west visibility is incomplete, response stalls in manual queues, and security sensors themselves cannot be verified."
            />

            <div className="mt-8 border border-[#8b0d1a]/50 bg-[#000000]">
              <div className="flex items-center justify-between border-b border-[#fff5e1]/[0.08] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a7f78]">
                <span>{`SIGNAL DIAGNOSTIC // ${active.code}`}</span>
                <span className="text-[#d94151]">ACTIVE VECTOR</span>
              </div>

              <div className="p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="mb-5 border border-[#fff5e1]/[0.08] bg-[#0b0405] p-4">
                      <ChallengeTraceDiagram index={activeIndex} />
                    </div>
                    <p className="text-sm leading-relaxed text-[#b5a79e]">
                      {active.detail}
                    </p>
                    <div className="mt-5 border-l-2 border-[#8b0d1a] bg-[#8b0d1a]/15 px-4 py-3">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#fff5e1]">
                        Operational Consequence
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#b5a79e]">
                        {active.impact}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Razor-Sharp Hairline List of the 5 Challenges */}
          <div className="lg:col-span-7 border-t border-[#fff5e1]/[0.1]">
            {PROBLEM_CHALLENGES.map((item, idx) => {
              const isSelected = idx === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex w-full items-start justify-between gap-6 border-b border-[#fff5e1]/[0.1] py-5 px-5 text-left transition-colors ${
                    isSelected
                      ? "bg-[#1a0508]"
                      : "bg-transparent hover:bg-[#120406]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-[3px] transition-opacity ${
                      isSelected
                        ? "bg-[#8b0d1a] opacity-100"
                        : "opacity-0"
                    }`}
                  />

                  <div className="flex items-start gap-6">
                    <span
                      className={`font-mono text-xs pt-1 ${
                        isSelected ? "text-[#d94151]" : "text-[#766d66]"
                      }`}
                    >
                      {item.code}
                    </span>
                    <div>
                      <h3
                        className={`font-[family-name:var(--font-display)] text-xl font-normal tracking-tight sm:text-2xl ${
                          isSelected
                            ? "text-[#fff5e1]"
                            : "text-[#c4b8b0] group-hover:text-[#fff5e1]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9e948d]">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className={`mt-1.5 h-4 w-4 shrink-0 transition-all ${
                      isSelected
                        ? "translate-x-1 text-[#fff5e1]"
                        : "text-[#5c534d] group-hover:text-[#b5a79e]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ChallengeTraceDiagram({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 320 96" className="h-24 w-full" aria-hidden="true">
      {index === 0 && (
        <>
          <rect x="14" y="24" width="60" height="36" fill="#000000" stroke="#fff5e1" strokeWidth="1.2" />
          <rect x="130" y="24" width="60" height="36" fill="#000000" stroke="#5c4749" strokeDasharray="3 3" strokeWidth="1.2" />
          <rect x="246" y="24" width="60" height="36" fill="#000000" stroke="#5c4749" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="74" y1="42" x2="130" y2="42" stroke="#8b0d1a" strokeWidth="1.4" />
          <line x1="190" y1="42" x2="246" y2="42" stroke="#d94151" strokeDasharray="3 3" strokeWidth="1.4" />
          <text x="160" y="84" textAnchor="middle" fill="#8a7f78" fontSize="8" fontFamily="monospace">
            BLIND EAST-WEST SEGMENTS
          </text>
        </>
      )}
      {index === 1 && (
        <>
          <path d="M12 64 Q 78 16, 150 48 T 308 26" fill="none" stroke="#8b0d1a" strokeWidth="1.6" />
          <line x1="12" y1="52" x2="308" y2="52" stroke="#3a2326" strokeDasharray="4 4" strokeWidth="1" />
          <rect x="147" y="45" width="6" height="6" fill="#fff5e1" />
          <rect x="255" y="29" width="6" height="6" fill="#d94151" />
          <text x="160" y="84" textAnchor="middle" fill="#8a7f78" fontSize="8" fontFamily="monospace">
            ADAPTIVE ACTIVITY EVADING SIGNATURES
          </text>
        </>
      )}
      {index === 2 && (
        <>
          <rect x="24" y="26" width="66" height="34" fill="#280408" stroke="#d94151" strokeWidth="1.2" />
          <text x="57" y="46" textAnchor="middle" fill="#fff5e1" fontSize="8" fontFamily="monospace">SENSOR?</text>
          <line x1="90" y1="43" x2="210" y2="43" stroke="#8b0d1a" strokeDasharray="4 3" strokeWidth="1.4" />
          <rect x="210" y="26" width="84" height="34" fill="#000000" stroke="#5c4749" strokeWidth="1.2" />
          <text x="252" y="46" textAnchor="middle" fill="#b5a79e" fontSize="8" fontFamily="monospace">BLIND ANALYTICS</text>
          <text x="160" y="84" textAnchor="middle" fill="#8a7f78" fontSize="8" fontFamily="monospace">
            UNVERIFIED COLLECTOR INTEGRITY
          </text>
        </>
      )}
      {index === 3 && (
        <>
          <line x1="20" y1="44" x2="300" y2="44" stroke="#3a161a" strokeWidth="2" />
          <rect x="44" y="40" width="8" height="8" fill="#d94151" />
          <rect x="156" y="40" width="8" height="8" fill="#8b0d1a" />
          <rect x="272" y="40" width="8" height="8" fill="#fff5e1" />
          <text x="48" y="28" textAnchor="middle" fill="#d94151" fontSize="7.5" fontFamily="monospace">SIGNAL</text>
          <text x="160" y="28" textAnchor="middle" fill="#b5a79e" fontSize="7.5" fontFamily="monospace">SPREAD</text>
          <text x="276" y="28" textAnchor="middle" fill="#fff5e1" fontSize="7.5" fontFamily="monospace">TRIAGE</text>
          <text x="160" y="84" textAnchor="middle" fill="#8a7f78" fontSize="8" fontFamily="monospace">
            DWELL TIME GROWS DURING QUEUE DELAYS
          </text>
        </>
      )}
      {index === 4 && (
        <>
          <rect x="20" y="24" width="74" height="34" fill="#000000" stroke="#8b0d1a" strokeWidth="1.2" />
          <rect x="123" y="24" width="74" height="34" fill="#000000" stroke="#fff5e1" strokeWidth="1.2" />
          <rect x="226" y="24" width="74" height="34" fill="#000000" stroke="#5c4749" strokeWidth="1.2" />
          <text x="57" y="44" textAnchor="middle" fill="#b5a79e" fontSize="8" fontFamily="monospace">INGEST</text>
          <text x="160" y="44" textAnchor="middle" fill="#fff5e1" fontSize="8" fontFamily="monospace">ANALYSIS</text>
          <text x="263" y="44" textAnchor="middle" fill="#9e948d" fontSize="8" fontFamily="monospace">ACTION</text>
          <path d="M103 34 L115 48 M206 34 L218 48" stroke="#d94151" strokeWidth="1.4" />
          <text x="160" y="84" textAnchor="middle" fill="#8a7f78" fontSize="8" fontFamily="monospace">
            DISCONNECTED TOOLS WITHOUT SHARED GOVERNANCE
          </text>
        </>
      )}
    </svg>
  );
}
