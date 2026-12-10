"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  AlertTriangle,
} from "lucide-react";
import { AUTONOMOUS_DEMO_STEPS } from "@/data/site-content";
import { SectionHeading } from "@/components/ui/MotionPrimitives";

export function AutonomousDemoSection() {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % AUTONOMOUS_DEMO_STEPS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const current = AUTONOMOUS_DEMO_STEPS[stepIndex];

  const handleNext = () => {
    setIsPlaying(false);
    setStepIndex((prev) => (prev + 1) % AUTONOMOUS_DEMO_STEPS.length);
  };

  const handleReset = () => {
    setStepIndex(0);
    setIsPlaying(true);
  };

  const statusTone =
    current.statusColor === "amber" || current.statusColor === "crimson"
      ? "border-[#d94151] bg-[#8b0d1a]/35 text-[#fff5e1]"
      : "border-[#8b0d1a] bg-[#1c0508] text-[#fff5e1]";

  return (
    <section
      id="autonomous-demo"
      className="relative border-t border-[#8b0d1a]/40 bg-[#080203] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="AUTONOMOUS DEFENSE SIMULATION"
            title="Respond With Intelligence. Contain With Control."
            description="Step through an illustrative incident response sequence demonstrating how NetrIQ verifies telemetry, evaluates threat confidence, and directs ARC staged containment."
          />

          <div className="inline-flex items-center gap-2.5 self-start border border-[#8b0d1a] bg-[#8b0d1a]/20 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#fff5e1] lg:self-end">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#d94151]" />
            <span>ILLUSTRATIVE DEMONSTRATION — NOT LIVE CUSTOMER TELEMETRY</span>
          </div>
        </div>

        <div className="mt-10 border border-[#8b0d1a]/55 bg-[#000000]">
          <div className="h-[2px] w-full trace-glow-line" />

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#fff5e1]/[0.08] bg-[#120406] px-5 py-4">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] text-[#fff5e1]">
              <span className="h-2 w-2 bg-[#8b0d1a]" />
              <span>NETRIQ // INCIDENT CONTAINMENT SEQUENCE (DEMO)</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="inline-flex items-center gap-1.5 border border-[#8b0d1a]/70 bg-[#000000] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#fff5e1] hover:bg-[#8b0d1a]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" /> PAUSE
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> PLAY
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 border border-[#8b0d1a]/70 bg-[#000000] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#fff5e1] hover:bg-[#8b0d1a]"
              >
                <SkipForward className="h-3.5 w-3.5" /> STEP
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 border border-[#8b0d1a]/70 bg-[#000000] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#fff5e1] hover:bg-[#8b0d1a]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> RESET
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Left Timeline */}
            <div className="border-b border-[#fff5e1]/[0.08] lg:col-span-5 lg:border-b-0 lg:border-r">
              <div className="border-b border-[#fff5e1]/[0.08] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a7f78]">
                Simulated Event Timeline
              </div>
              <div className="divide-y divide-[#fff5e1]/[0.08]">
                {AUTONOMOUS_DEMO_STEPS.map((item, idx) => {
                  const isCurrent = idx === stepIndex;
                  const isDone = idx < stepIndex;

                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setStepIndex(idx);
                      }}
                      className={`relative flex w-full items-start gap-4 px-5 py-3.5 text-left transition-colors ${
                        isCurrent
                          ? "bg-[#1c0508]"
                          : isDone
                            ? "bg-transparent opacity-85 hover:bg-[#120406]"
                            : "bg-transparent opacity-55 hover:opacity-90"
                      }`}
                    >
                      {isCurrent && (
                        <span className="absolute inset-y-0 left-0 w-[3px] bg-[#8b0d1a]" />
                      )}
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center font-mono text-[11px] font-semibold ${
                          isCurrent
                            ? "bg-[#fff5e1] text-[#000000]"
                            : isDone
                              ? "border border-[#8b0d1a] bg-[#8b0d1a]/30 text-[#fff5e1]"
                              : "border border-[#fff5e1]/20 text-[#8a7f78]"
                        }`}
                      >
                        {item.step}
                      </span>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#d94151]">
                          {`${item.timeOffset} · ${item.stage}`}
                        </div>
                        <div className="mt-1 text-sm font-medium text-[#fff5e1]">
                          {item.title}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Telemetry Canvas */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${statusTone}`}
                  >
                    <span className="h-1.5 w-1.5 bg-[#fff5e1]" />
                    {current.containmentStage}
                  </span>
                  <span className="font-mono text-xs text-[#8a7f78]">
                    {`STEP ${current.step} / ${AUTONOMOUS_DEMO_STEPS.length}`}
                  </span>
                </div>

                <div className="mt-5 border border-[#8b0d1a]/45 bg-[#080203] p-5">
                  <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#766d66]">
                    <span>SIMULATED TOPOLOGY GRAPH</span>
                    <span>TARGET NODE: WKSTN-042</span>
                  </div>

                  <svg
                    viewBox="0 0 540 185"
                    className="h-44 w-full"
                    aria-label="Simulated node isolation sequence"
                  >
                    <line
                      x1="95"
                      y1="92"
                      x2="255"
                      y2="92"
                      stroke={stepIndex >= 4 ? "#fff5e1" : "#8b0d1a"}
                      strokeWidth="1.6"
                      strokeDasharray={stepIndex >= 4 ? "4 4" : undefined}
                    />
                    <line x1="255" y1="92" x2="415" y2="46" stroke="#5c131b" strokeWidth="1.4" />
                    <line
                      x1="255"
                      y1="92"
                      x2="415"
                      y2="140"
                      stroke={stepIndex >= 4 ? "#d94151" : "#421015"}
                      strokeWidth="1.4"
                      strokeDasharray={stepIndex >= 4 ? "3 4" : undefined}
                    />

                    <rect x="44" y="68" width="102" height="48" fill="#000000" stroke="#8b0d1a" strokeWidth="1.4" />
                    <text x="95" y="90" textAnchor="middle" fill="#fff5e1" fontSize="9.5" fontFamily="monospace">EDGE-03</text>
                    <text x="95" y="104" textAnchor="middle" fill="#9e948d" fontSize="7.5" fontFamily="monospace">ZEEK / SURICATA</text>

                    <polygon points="255,48 310,92 255,136 200,92" fill="#1c0508" stroke={stepIndex >= 3 ? "#fff5e1" : "#8b0d1a"} strokeWidth="1.8" />
                    <text x="255" y="90" textAnchor="middle" fill="#fff5e1" fontSize="10" fontFamily="monospace">NETRIQ</text>
                    <text x="255" y="104" textAnchor="middle" fill="#d94151" fontSize="7.5" fontFamily="monospace">
                      {stepIndex >= 3 ? "ARC ACTIVE" : "TRUST ENGINE"}
                    </text>

                    <rect x="382" y="24" width="120" height="44" fill="#000000" stroke="#fff5e1" strokeWidth="1.2" />
                    <text x="442" y="44" textAnchor="middle" fill="#fff5e1" fontSize="9.5" fontFamily="monospace">APP-CLUSTER</text>
                    <text x="442" y="57" textAnchor="middle" fill="#9e948d" fontSize="7.5" fontFamily="monospace">UNINTERRUPTED</text>

                    {stepIndex >= 4 && (
                      <motion.rect
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        x="374"
                        y="110"
                        width="136"
                        height="60"
                        fill="none"
                        stroke="#fff5e1"
                        strokeDasharray="5 3"
                        strokeWidth="1.4"
                      />
                    )}
                    <rect
                      x="382"
                      y="118"
                      width="120"
                      height="44"
                      fill="#1c0508"
                      stroke={stepIndex >= 4 ? "#fff5e1" : "#d94151"}
                      strokeWidth="1.4"
                    />
                    <text
                      x="442"
                      y="138"
                      textAnchor="middle"
                      fill="#fff5e1"
                      fontSize="9.5"
                      fontFamily="monospace"
                    >
                      WKSTN-042
                    </text>
                    <text x="442" y="151" textAnchor="middle" fill="#b5a79e" fontSize="7.5" fontFamily="monospace">
                      {stepIndex >= 4 ? "STAGED ISOLATION" : "ANOMALY SOURCE"}
                    </text>
                  </svg>
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-normal text-[#fff5e1]">
                  {current.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9e948d]">
                  {current.detail}
                </p>

                <div className="mt-4 border border-[#8b0d1a]/50 bg-[#0b0405] px-4 py-3 font-mono text-xs text-[#fff5e1] overflow-x-auto">
                  {current.telemetry}
                </div>
              </div>

              <div className="mt-7 grid gap-5 border-t border-[#fff5e1]/[0.08] pt-5 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#8a7f78]">
                    <span>SIMULATED THREAT CONFIDENCE</span>
                    <span className="text-[#fff5e1]">{current.confidence}%</span>
                  </div>
                  <div className="mt-2 h-1.5 bg-[#1c0508]">
                    <motion.div
                      animate={{ width: `${current.confidence}%` }}
                      transition={{ duration: 0.4 }}
                      className="h-full bg-gradient-to-r from-[#8b0d1a] to-[#d94151]"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#8a7f78]">
                    <span>SIMULATED SENSOR TRUST</span>
                    <span className="text-[#fff5e1]">{current.sensorTrust}%</span>
                  </div>
                  <div className="mt-2 h-1.5 bg-[#1c0508]">
                    <motion.div
                      animate={{ width: `${current.sensorTrust}%` }}
                      transition={{ duration: 0.4 }}
                      className="h-full bg-gradient-to-r from-[#8b0d1a] to-[#fff5e1]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
