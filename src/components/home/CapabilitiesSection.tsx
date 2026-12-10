"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { NETRIQ_CAPABILITIES, type NetriqCapability } from "@/data/site-content";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

interface CapabilitiesSectionProps {
  mode?: "interactive" | "expanded";
}

export function CapabilitiesSection({
  mode = "interactive",
}: CapabilitiesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = NETRIQ_CAPABILITIES[activeIndex];

  if (mode === "expanded") {
    return (
      <section
        id="capabilities"
        className="relative border-t border-[#fff5e1]/[0.1] bg-[#000000] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="THE NETRIQ PLATFORM"
            title="Introducing NetrIQ. Intelligence Behind Every Defense."
            description="Nine integrated architectural capabilities unifying raw network visibility, sensor trust verification, continuous environment sweeps, and safety-gated autonomous containment."
          />
          <div className="mt-14 border-t border-[#fff5e1]/[0.1]">
            {NETRIQ_CAPABILITIES.map((cap, idx) => (
              <CapabilityBand key={cap.id} capability={cap} index={idx} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="capabilities"
      className="relative border-t border-[#8b0d1a]/40 bg-[#000000] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="THE NETRIQ PLATFORM"
            title="Introducing NetrIQ. Intelligence Behind Every Defense."
            description="Select any of the nine core modules to inspect how NetrIQ transforms network telemetry into trusted, controlled autonomous defense."
          />

          <Link
            href="/platform"
            className="inline-flex items-center gap-2 self-start border border-[#8b0d1a] bg-[#8b0d1a]/20 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#fff5e1] transition-colors hover:bg-[#8b0d1a] lg:self-end"
          >
            <span>Full Platform Breakdown</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid border border-[#8b0d1a]/50 bg-[#080203] lg:grid-cols-12">
          <div className="divide-y divide-[#fff5e1]/[0.08] border-b border-[#fff5e1]/[0.1] lg:col-span-5 lg:border-b-0 lg:border-r">
            {NETRIQ_CAPABILITIES.map((cap, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors ${
                    isSelected
                      ? "bg-[#1c0508]"
                      : "bg-transparent hover:bg-[#120406]"
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[3px] bg-[#8b0d1a]"
                    />
                  )}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs shrink-0 ${
                        isSelected ? "text-[#d94151]" : "text-[#766d66]"
                      }`}
                    >
                      {cap.number}
                    </span>
                    <span
                      className={`truncate text-sm font-medium ${
                        isSelected
                          ? "text-[#fff5e1]"
                          : "text-[#b5a79e] group-hover:text-[#fff5e1]"
                      }`}
                    >
                      {cap.title}
                    </span>
                  </div>
                  <span
                    className={`hidden sm:inline-block shrink-0 font-mono text-[10px] uppercase tracking-wider ${
                      isSelected ? "text-[#d94151]" : "text-[#635852]"
                    }`}
                  >
                    {isSelected ? "ACTIVE" : cap.category.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#b5a79e]">
                      <span className="h-1.5 w-1.5 bg-[#8b0d1a]" />
                      <span>{`MODULE ${active.number} // ${active.category}`}</span>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#766d66]">
                      {active.telemetryTag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#fff5e1] sm:text-3xl">
                    {active.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#b5a79e] sm:text-base">
                    {active.description}
                  </p>

                  <div className="my-6 border border-[#8b0d1a]/40 bg-[#000000] p-4 sm:p-5">
                    <div className="mb-3 flex items-center justify-between border-b border-[#fff5e1]/[0.08] pb-2.5 font-mono text-[10px] tracking-[0.16em] text-[#766d66]">
                      <span>{`SCHEMATIC // ${active.number}`}</span>
                      <span className="inline-flex items-center gap-1.5 text-[#d94151]">
                        <span className="h-1.5 w-1.5 bg-[#8b0d1a]" />
                        ACTIVE TRACE
                      </span>
                    </div>
                    <CapabilityGraphic index={activeIndex} />
                  </div>

                  <ul className="space-y-2.5">
                    {active.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-[#9e948d]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#8b0d1a]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#fff5e1]/[0.1] pt-4 font-mono text-[11px] text-[#8a7f78]">
                  <span>{`${activeIndex + 1} OF ${NETRIQ_CAPABILITIES.length} CAPABILITIES`}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + NETRIQ_CAPABILITIES.length) %
                            NETRIQ_CAPABILITIES.length
                        )
                      }
                      className="border border-[#8b0d1a]/60 bg-[#000000] px-3 py-1 text-[10px] uppercase tracking-wider text-[#fff5e1] hover:bg-[#8b0d1a]"
                    >
                      PREV
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex + 1) % NETRIQ_CAPABILITIES.length
                        )
                      }
                      className="border border-[#8b0d1a]/60 bg-[#000000] px-3 py-1 text-[10px] uppercase tracking-wider text-[#fff5e1] hover:bg-[#8b0d1a]"
                    >
                      NEXT
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function CapabilityBand({
  capability,
  index,
}: {
  capability: NetriqCapability;
  index: number;
}) {
  const visualLeft = index % 2 === 1;

  return (
    <Reveal delay={0.04}>
      <article
        id={`cap-${capability.id}`}
        className="scroll-mt-24 grid border-b border-[#fff5e1]/[0.1] lg:grid-cols-12"
      >
        <div
          className={`flex flex-col justify-between bg-[#080203] p-6 sm:p-10 lg:col-span-6 lg:p-12 ${
            visualLeft
              ? "lg:order-2 lg:border-l lg:border-[#fff5e1]/[0.08]"
              : "lg:order-1 lg:border-r lg:border-[#fff5e1]/[0.08]"
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#b5a79e]">
                <span className="h-1.5 w-1.5 bg-[#8b0d1a]" />
                <span>{`MODULE ${capability.number}`}</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#766d66]">
                {capability.category}
              </span>
            </div>

            <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#fff5e1] sm:text-3xl">
              {capability.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-[#b5a79e]">
              {capability.description}
            </p>

            <ul className="mt-7 space-y-3 border-t border-[#fff5e1]/[0.08] pt-6">
              {capability.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#9e948d]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#8b0d1a]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[#fff5e1]/[0.08] pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#766d66]">
            <span>{capability.telemetryTag}</span>
            <span className="text-[#d94151]">{`NETRIQ // ${capability.number}`}</span>
          </div>
        </div>

        <div
          className={`relative flex items-center justify-center overflow-hidden bg-[#120406] p-6 sm:p-10 lg:col-span-6 ${
            visualLeft ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-micro-dots opacity-35"
          />
          <div className="relative w-full border border-[#8b0d1a]/45 bg-[#000000]/95 p-5 sm:p-6">
            <CapabilityGraphic index={index} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function CapabilityGraphic({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 420 140"
      className="h-36 w-full"
      aria-hidden="true"
    >
      <line x1="0" y1="70" x2="420" y2="70" stroke="#22060a" strokeWidth="1" />
      <line x1="210" y1="10" x2="210" y2="130" stroke="#22060a" strokeWidth="1" />

      {index === 0 && (
        <>
          <rect x="20" y="22" width="96" height="34" fill="#0b0405" stroke="#8b0d1a" strokeWidth="1.2" />
          <text x="68" y="42" textAnchor="middle" fill="#fff5e1" fontSize="10" fontFamily="monospace">SURICATA</text>
          <rect x="20" y="84" width="96" height="34" fill="#0b0405" stroke="#8b0d1a" strokeWidth="1.2" />
          <text x="68" y="104" textAnchor="middle" fill="#fff5e1" fontSize="10" fontFamily="monospace">ZEEK</text>
          <path d="M116 39 C 165 39, 165 70, 224 70" fill="none" stroke="#fff5e1" strokeWidth="1.3" />
          <path d="M116 101 C 165 101, 165 70, 224 70" fill="none" stroke="#8b0d1a" strokeWidth="1.5" />
          <rect x="224" y="44" width="172" height="52" fill="#1c0508" stroke="#8b0d1a" strokeWidth="1.4" />
          <text x="310" y="67" textAnchor="middle" fill="#fff5e1" fontSize="10" fontFamily="monospace">TELEMETRY INGESTION</text>
          <text x="310" y="83" textAnchor="middle" fill="#b5a79e" fontSize="8" fontFamily="monospace">NORMALIZED STREAM</text>
        </>
      )}

      {index === 1 && (
        <>
          <rect x="22" y="48" width="88" height="44" fill="#0b0405" stroke="#8b0d1a" strokeWidth="1.2" />
          <text x="66" y="73" textAnchor="middle" fill="#b5a79e" fontSize="9.5" fontFamily="monospace">COLLECTOR</text>
          <line x1="110" y1="70" x2="156" y2="70" stroke="#fff5e1" strokeWidth="1.3" />
          <polygon points="210,24 266,70 210,116 154,70" fill="#1c0508" stroke="#8b0d1a" strokeWidth="1.6" />
          <text x="210" y="67" textAnchor="middle" fill="#fff5e1" fontSize="9.5" fontFamily="monospace">TRUST</text>
          <text x="210" y="80" textAnchor="middle" fill="#d94151" fontSize="8" fontFamily="monospace">ENGINE</text>
          <line x1="266" y1="70" x2="312" y2="70" stroke="#fff5e1" strokeWidth="1.3" />
          <rect x="312" y="48" width="88" height="44" fill="#0b0405" stroke="#fff5e1" strokeWidth="1.2" />
          <text x="356" y="73" textAnchor="middle" fill="#fff5e1" fontSize="9.5" fontFamily="monospace">VERIFIED</text>
        </>
      )}

      {index === 2 && (
        <>
          <line x1="24" y1="70" x2="396" y2="70" stroke="#3a0a10" strokeWidth="2" />
          {[64, 154, 244, 334].map((x, idx) => (
            <g key={x}>
              <rect x={x - 24} y="42" width="48" height="56" fill="#0b0405" stroke={idx === 2 ? "#fff5e1" : "#8b0d1a"} strokeWidth="1.3" />
              <rect x={x - 4} y="66" width="8" height="8" fill={idx === 2 ? "#fff5e1" : "#8b0d1a"} />
              <text x={x} y="32" textAnchor="middle" fill="#8a7f78" fontSize="8" fontFamily="monospace">
                {`NODE-0${idx + 1}`}
              </text>
              <text x={x} y="116" textAnchor="middle" fill="#b5a79e" fontSize="7.5" fontFamily="monospace">
                SWEEP OK
              </text>
            </g>
          ))}
        </>
      )}

      {index === 3 && (
        <>
          <path d="M24 108 C 80 104, 108 48, 158 64 C 206 80, 236 26, 286 42 C 330 56, 360 36, 398 32" fill="none" stroke="#fff5e1" strokeWidth="1.6" />
          <path d="M24 114 C 95 110, 145 88, 210 92 C 280 96, 335 76, 398 80" fill="none" stroke="#8b0d1a" strokeWidth="1.5" />
          <rect x="256" y="34" width="8" height="8" fill="#d94151" />
          <circle cx="260" cy="38" r="14" fill="none" stroke="#8b0d1a" strokeDasharray="3 3" strokeWidth="1.4" />
          <text x="260" y="16" textAnchor="middle" fill="#fff5e1" fontSize="8.5" fontFamily="monospace">CORRELATED ANOMALY</text>
        </>
      )}

      {index === 4 && (
        <>
          <rect x="24" y="49" width="96" height="42" fill="#0b0405" stroke="#8b0d1a" strokeWidth="1.2" />
          <text x="72" y="73" textAnchor="middle" fill="#b5a79e" fontSize="9.5" fontFamily="monospace">THREAT EVENT</text>
          <line x1="120" y1="70" x2="160" y2="70" stroke="#fff5e1" strokeWidth="1.3" />
          <rect x="160" y="36" width="104" height="68" fill="#1c0508" stroke="#8b0d1a" strokeWidth="1.5" />
          <text x="212" y="67" textAnchor="middle" fill="#fff5e1" fontSize="9.5" fontFamily="monospace">RESPONSE</text>
          <text x="212" y="81" textAnchor="middle" fill="#d94151" fontSize="8" fontFamily="monospace">POLICY MATRIX</text>
          <line x1="264" y1="70" x2="304" y2="70" stroke="#fff5e1" strokeWidth="1.3" />
          <rect x="304" y="49" width="94" height="42" fill="#0b0405" stroke="#fff5e1" strokeWidth="1.2" />
          <text x="351" y="73" textAnchor="middle" fill="#fff5e1" fontSize="9.5" fontFamily="monospace">COORDINATED</text>
        </>
      )}

      {index === 5 && (
        <>
          <rect x="32" y="30" width="356" height="80" fill="#080203" stroke="#52070f" strokeWidth="1.2" />
          <rect x="138" y="40" width="144" height="60" fill="#1c0508" stroke="#8b0d1a" strokeWidth="1.6" />
          <text x="210" y="67" textAnchor="middle" fill="#fff5e1" fontSize="11" fontFamily="monospace">ARC GATE</text>
          <text x="210" y="83" textAnchor="middle" fill="#d94151" fontSize="8" fontFamily="monospace">CONFIDENCE + SAFETY</text>
          <rect x="52" y="60" width="56" height="20" fill="#0b0405" stroke="#8b0d1a" strokeWidth="1" />
          <text x="80" y="73" textAnchor="middle" fill="#b5a79e" fontSize="8" fontFamily="monospace">TRUST</text>
          <rect x="312" y="60" width="56" height="20" fill="#0b0405" stroke="#fff5e1" strokeWidth="1" />
          <text x="340" y="73" textAnchor="middle" fill="#fff5e1" fontSize="8" fontFamily="monospace">DIRECTIVE</text>
          <line x1="108" y1="70" x2="138" y2="70" stroke="#8b0d1a" strokeWidth="1.3" />
          <line x1="282" y1="70" x2="312" y2="70" stroke="#fff5e1" strokeWidth="1.3" />
        </>
      )}

      {index === 6 && (
        <>
          {[
            { x: 24, label: "STAGE 1", sub: "OBSERVE", stroke: "#8b0d1a" },
            { x: 122, label: "STAGE 2", sub: "RESTRICT", stroke: "#d94151" },
            { x: 220, label: "STAGE 3", sub: "ISOLATE", stroke: "#fff5e1" },
            { x: 318, label: "AUDIT", sub: "MONITOR", stroke: "#8b0d1a" },
          ].map((s, idx) => (
            <g key={s.label}>
              <rect x={s.x} y="42" width="80" height="56" fill="#0b0405" stroke={s.stroke} strokeWidth="1.3" />
              <text x={s.x + 40} y="65" textAnchor="middle" fill="#fff5e1" fontSize="9.5" fontFamily="monospace">{s.label}</text>
              <text x={s.x + 40} y="81" textAnchor="middle" fill={s.stroke} fontSize="8" fontFamily="monospace">{s.sub}</text>
              {idx < 3 && (
                <line x1={s.x + 80} y1="70" x2={s.x + 98} y2="70" stroke="#52070f" strokeWidth="1.4" />
              )}
            </g>
          ))}
        </>
      )}

      {index === 7 && (
        <>
          <rect x="44" y="18" width="332" height="104" fill="none" stroke="#8b0d1a" strokeDasharray="6 4" strokeWidth="1.6" />
          <rect x="100" y="38" width="220" height="64" fill="#1c0508" stroke="#fff5e1" strokeWidth="1.2" />
          <text x="210" y="67" textAnchor="middle" fill="#fff5e1" fontSize="10.5" fontFamily="monospace">NETRIQ CONTROL PLANE</text>
          <text x="210" y="83" textAnchor="middle" fill="#b5a79e" fontSize="8" fontFamily="monospace">HARDENED SELF-DEFENSE PERIMETER</text>
        </>
      )}

      {index === 8 && (
        <>
          <rect x="28" y="49" width="88" height="42" fill="#280408" stroke="#d94151" strokeWidth="1.3" />
          <text x="72" y="73" textAnchor="middle" fill="#fff5e1" fontSize="9" fontFamily="monospace">SCENARIO</text>
          <line x1="116" y1="70" x2="162" y2="70" stroke="#d94151" strokeDasharray="4 3" strokeWidth="1.5" />
          <rect x="162" y="38" width="110" height="64" fill="#0b0405" stroke="#8b0d1a" strokeWidth="1.5" />
          <text x="217" y="67" textAnchor="middle" fill="#fff5e1" fontSize="9.5" fontFamily="monospace">ADVERSARIAL</text>
          <text x="217" y="81" textAnchor="middle" fill="#b5a79e" fontSize="8" fontFamily="monospace">VALIDATION</text>
          <line x1="272" y1="70" x2="312" y2="70" stroke="#fff5e1" strokeWidth="1.4" />
          <rect x="312" y="49" width="82" height="42" fill="#0b0405" stroke="#fff5e1" strokeWidth="1.2" />
          <text x="353" y="73" textAnchor="middle" fill="#fff5e1" fontSize="9" fontFamily="monospace">RESILIENT</text>
        </>
      )}
    </svg>
  );
}
