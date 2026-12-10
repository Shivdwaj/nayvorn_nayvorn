"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Shield, Crosshair } from "lucide-react";
import { ARCHITECTURE_STAGES } from "@/data/site-content";
import { SectionHeading } from "@/components/ui/MotionPrimitives";

type FocusSelection =
  | { type: "stage"; index: number }
  | { type: "self-defense" }
  | { type: "adversarial" };

export function ArchitectureSection() {
  const [selection, setSelection] = useState<FocusSelection>({
    type: "stage",
    index: 2,
  });

  const activeStage =
    selection.type === "stage" ? ARCHITECTURE_STAGES[selection.index] : null;

  return (
    <section
      id="architecture"
      className="relative border-t border-[#8b0d1a]/40 bg-[#080203] py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-trace-grid opacity-45"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="SYSTEM ARCHITECTURE"
          title="From Network Signals to Intelligent Defense."
          description="Follow how telemetry moves from the network environment through sensor validation, analysis, watchdog monitoring, and ARC staged containment—protected by a hardened control plane."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-2.5">
            <StageRow
              stage={ARCHITECTURE_STAGES[0]}
              selected={selection.type === "stage" && selection.index === 0}
              onSelect={() => setSelection({ type: "stage", index: 0 })}
              compact
            />

            <TraceConnector label="TELEMETRY INGEST" compact />

            {/* SELF-DEFENSE ARCHITECTURE protective enclosure */}
            <div
              className={`relative border p-4 sm:p-5 transition-all ${
                selection.type === "self-defense"
                  ? "border-[#fff5e1] bg-[#1c0508]"
                  : "border-[#8b0d1a] bg-[#000000]/95"
              }`}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#8b0d1a]/40 pb-3">
                <button
                  type="button"
                  onClick={() => setSelection({ type: "self-defense" })}
                  className="inline-flex items-center gap-3 text-left group"
                >
                  <span className="flex h-7 w-7 items-center justify-center border border-[#8b0d1a] bg-[#8b0d1a]/25 text-[#fff5e1]">
                    <Shield className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <span className="block font-mono text-[11px] font-semibold tracking-[0.16em] text-[#fff5e1]">
                      SELF-DEFENSE ARCHITECTURE
                    </span>
                    <span className="block text-[11px] text-[#9e948d]">
                      Protective layer surrounding the core security control plane
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelection({ type: "self-defense" })}
                  className="border border-[#8b0d1a] bg-[#8b0d1a]/25 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#fff5e1] hover:bg-[#fff5e1] hover:text-[#000000]"
                >
                  INSPECT LAYER
                </button>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {ARCHITECTURE_STAGES.slice(1, 7).map((stage, offsetIdx) => {
                  const realIdx = offsetIdx + 1;
                  return (
                    <StageRow
                      key={stage.id}
                      stage={stage}
                      selected={
                        selection.type === "stage" &&
                        selection.index === realIdx
                      }
                      onSelect={() =>
                        setSelection({ type: "stage", index: realIdx })
                      }
                      compact
                    />
                  );
                })}
              </div>
            </div>

            <TraceConnector label="GRADUATED ACTION" compact />

            <StageRow
              stage={ARCHITECTURE_STAGES[7]}
              selected={selection.type === "stage" && selection.index === 7}
              onSelect={() => setSelection({ type: "stage", index: 7 })}
              compact
            />

            {/* ADVERSARIAL TESTING cross-platform validation */}
            <button
              type="button"
              onClick={() => setSelection({ type: "adversarial" })}
              className={`mt-3 flex w-full flex-wrap items-center justify-between gap-4 border p-4 text-left transition-all ${
                selection.type === "adversarial"
                  ? "border-[#fff5e1] bg-[#8b0d1a]/30"
                  : "border-[#8b0d1a]/65 bg-[#120406] hover:border-[#fff5e1]/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#8b0d1a] bg-[#000000] text-[#fff5e1]">
                  <Crosshair className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono text-xs font-semibold tracking-[0.14em] text-[#fff5e1]">
                    ADVERSARIAL TESTING // PLATFORM-WIDE VALIDATION
                  </div>
                  <p className="mt-0.5 text-xs text-[#9e948d]">
                    Exercises detection, sensor trust, and ARC across all modules
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#d94151]">
                INSPECT <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>

          {/* Right Inspector Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="border border-[#8b0d1a]/55 bg-[#000000]">
              <div className="h-[2px] w-full trace-glow-line" />
              <div className="flex items-center justify-between border-b border-[#fff5e1]/[0.08] px-6 py-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#fff5e1]">
                  Architecture Inspector
                </span>
                <span className="font-mono text-[10px] text-[#766d66]">
                  SELECT ANY STAGE
                </span>
              </div>

              <div className="p-6 sm:p-8">
                {activeStage ? (
                  <div>
                    <div className="font-mono text-xs text-[#d94151]">
                      {`STAGE ${activeStage.step} // ${activeStage.shortLabel}`}
                    </div>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-normal text-[#fff5e1]">
                      {activeStage.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#9e948d]">
                      {activeStage.description}
                    </p>

                    <div className="mt-7 space-y-3">
                      <div className="border border-[#fff5e1]/[0.1] bg-[#0b0405] p-4">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a7f78]">
                          Incoming Signals
                        </div>
                        <p className="mt-1.5 text-sm text-[#b5a79e]">
                          {activeStage.inputs}
                        </p>
                      </div>
                      <div className="border border-[#8b0d1a]/70 bg-[#8b0d1a]/15 p-4">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#fff5e1]">
                          Stage Output
                        </div>
                        <p className="mt-1.5 text-sm text-[#fff5e1]">
                          {activeStage.outputs}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : selection.type === "self-defense" ? (
                  <div>
                    <div className="font-mono text-xs text-[#d94151]">
                      {"PROTECTIVE LAYER // CONTROL PLANE"}
                    </div>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-normal text-[#fff5e1]">
                      Self-Defense Architecture
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#9e948d]">
                      Surrounds NetrIQ&apos;s ingestion, trust, analysis,
                      watchdog, and response subsystems as a protective layer—helping
                      safeguard the security control plane itself from tampering
                      or interference.
                    </p>
                    <div className="mt-7 border border-[#8b0d1a]/70 bg-[#8b0d1a]/15 p-4">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#fff5e1]">
                        Control-Plane Integrity
                      </div>
                      <p className="mt-1.5 text-sm text-[#b5a79e]">
                        Ensures autonomous containment directives originate from
                        a verified, protected platform state.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="font-mono text-xs text-[#d94151]">
                      {"VALIDATION CAPABILITY // PLATFORM-WIDE"}
                    </div>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-normal text-[#fff5e1]">
                      Adversarial Testing
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#9e948d]">
                      Spans across the NetrIQ platform to test detection logic,
                      sensor trust thresholds, watchdog alerting, and ARC staged
                      containment under adversarial scenarios.
                    </p>
                    <div className="mt-7 border border-[#8b0d1a]/70 bg-[#8b0d1a]/15 p-4">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#fff5e1]">
                        Resilience Verification
                      </div>
                      <p className="mt-1.5 text-sm text-[#b5a79e]">
                        Validates policy behavior and defensive readiness before
                        live incidents occur.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StageRow({
  stage,
  selected,
  onSelect,
  compact = false,
}: {
  stage: (typeof ARCHITECTURE_STAGES)[number];
  selected: boolean;
  onSelect: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative flex w-full items-center justify-between gap-4 border text-left transition-colors ${
        compact ? "px-4 py-3" : "px-5 py-4"
      } ${
        selected
          ? "border-[#fff5e1]/60 bg-[#280408]"
          : "border-[#fff5e1]/[0.1] bg-[#0b0405] hover:border-[#8b0d1a] hover:bg-[#160507]"
      }`}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center font-mono text-[11px] font-semibold ${
            selected
              ? "bg-[#fff5e1] text-[#000000]"
              : "border border-[#8b0d1a]/70 bg-[#000000] text-[#b5a79e]"
          }`}
        >
          {stage.step}
        </span>
        <div className="min-w-0">
          <div className="truncate font-mono text-[11px] font-semibold tracking-[0.12em] text-[#fff5e1]">
            {stage.shortLabel}
          </div>
          {!compact && (
            <div className="mt-0.5 text-xs text-[#9e948d]">{stage.title}</div>
          )}
        </div>
      </div>
      <span
        className={`shrink-0 font-mono text-[10px] tracking-[0.14em] ${
          selected ? "text-[#fff5e1]" : "text-[#766d66] group-hover:text-[#b5a79e]"
        }`}
      >
        {selected ? "ACTIVE" : "INSPECT"}
      </span>
    </button>
  );
}

function TraceConnector({
  label,
  compact = false,
}: {
  label?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-2.5 ${
        compact ? "py-0.5" : "py-1"
      }`}
      aria-hidden="true"
    >
      <motion.div
        animate={{ y: [0, 3, 0], opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="text-[#8b0d1a]"
      >
        <ArrowDown className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} />
      </motion.div>
      {label && (
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#766d66]">
          {label}
        </span>
      )}
    </div>
  );
}
