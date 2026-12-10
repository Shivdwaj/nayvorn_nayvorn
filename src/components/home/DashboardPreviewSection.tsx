"use client";

import React, { useState } from "react";
import {
  Activity,
  ShieldCheck,
  AlertCircle,
  Cpu,
  HeartPulse,
  BarChart3,
  Radio,
  Lock,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/MotionPrimitives";

type ConsoleView = "overview" | "trust" | "containment";

export function DashboardPreviewSection() {
  const [view, setView] = useState<ConsoleView>("overview");

  return (
    <section
      id="dashboard"
      className="relative border-t border-[#8b0d1a]/40 bg-[#000000] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="INTERFACE CONCEPT"
            title="Unified Visibility Across Telemetry, Trust, and Containment."
            description="An illustrative NetrIQ console concept bringing network overview, sensor trust validation, threat intelligence, ARC response activity, and system health into one operational workspace."
          />

          <div className="self-start border border-[#8b0d1a] bg-[#8b0d1a]/20 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#fff5e1] lg:self-end">
            CONCEPT PREVIEW // ILLUSTRATIVE INTERFACE ONLY
          </div>
        </div>

        <div className="mt-10 border border-[#8b0d1a]/55 bg-[#080203]">
          <div className="h-[2px] w-full trace-glow-line" />

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#fff5e1]/[0.08] bg-[#120406] px-5 py-3.5">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-[#fff5e1]">
              <span className="h-2 w-2 bg-[#8b0d1a]" />
              <span>NAYVORN NETRIQ // CONSOLE CONCEPT</span>
            </div>

            <div className="flex items-center border border-[#8b0d1a]/60 bg-[#000000]">
              {(
                [
                  { id: "overview", label: "Overview" },
                  { id: "trust", label: "Sensor Trust" },
                  { id: "containment", label: "Containment & ARC" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  className={`px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    view === tab.id
                      ? "bg-[#fff5e1] text-[#000000] font-semibold"
                      : "text-[#9e948d] hover:text-[#fff5e1]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid divide-y divide-[#fff5e1]/[0.08] border-b border-[#fff5e1]/[0.08] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <ConsoleMetric
              icon={<Radio className="h-4 w-4 text-[#d94151]" />}
              label="Network Overview"
              value="Segmented Mesh"
              subtext="Illustrative zones: Core, DMZ, Edge"
            />
            <ConsoleMetric
              icon={<ShieldCheck className="h-4 w-4 text-[#fff5e1]" />}
              label="Sensor Trust Status"
              value="Validated"
              subtext="Suricata & Zeek feeds integrity-checked"
            />
            <ConsoleMetric
              icon={<Lock className="h-4 w-4 text-[#d94151]" />}
              label="Containment Status"
              value="ARC Guarded"
              subtext="Policy gates & staged rules armed"
            />
            <ConsoleMetric
              icon={<HeartPulse className="h-4 w-4 text-[#fff5e1]" />}
              label="System Health"
              value="Watchdog Nominal"
              subtext="Control-plane self-defense active"
            />
          </div>

          <div className="grid lg:grid-cols-12">
            <div className="border-b border-[#fff5e1]/[0.08] p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <BarChart3 className="h-4 w-4 text-[#d94151]" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#fff5e1]">
                    {view === "trust"
                      ? "Sensor Trust Telemetry Profile"
                      : view === "containment"
                        ? "ARC Staged Containment Activity"
                        : "Security Analytics & Event Timeline"}
                  </h3>
                </div>
                <span className="font-mono text-[10px] text-[#766d66]">
                  SAMPLE VIEW
                </span>
              </div>

              <div className="mt-5 border border-[#8b0d1a]/40 bg-[#000000] p-4">
                <svg
                  viewBox="0 0 540 150"
                  className="h-40 w-full"
                  aria-label="Illustrative security analytics visualization"
                >
                  <defs>
                    <linearGradient id="dt-area-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b0d1a" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#8b0d1a" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="35" x2="540" y2="35" stroke="#1c0508" strokeWidth="1" />
                  <line x1="0" y1="75" x2="540" y2="75" stroke="#1c0508" strokeWidth="1" />
                  <line x1="0" y1="115" x2="540" y2="115" stroke="#1c0508" strokeWidth="1" />
                  <path
                    d="M0 112 C 65 108, 120 96, 180 100 C 245 104, 290 88, 355 92 C 420 96, 480 86, 540 90"
                    fill="none"
                    stroke="#8b0d1a"
                    strokeWidth="1.6"
                  />
                  <path
                    d={
                      view === "trust"
                        ? "M0 44 C 70 42, 130 46, 200 40 C 270 36, 330 45, 400 38 C 460 34, 500 37, 540 35 L 540 150 L 0 150 Z"
                        : "M0 102 C 60 95, 110 78, 175 86 C 235 92, 275 42, 330 58 C 395 76, 460 48, 540 62 L 540 150 L 0 150 Z"
                    }
                    fill="url(#dt-area-fill)"
                  />
                  <path
                    d={
                      view === "trust"
                        ? "M0 44 C 70 42, 130 46, 200 40 C 270 36, 330 45, 400 38 C 460 34, 500 37, 540 35"
                        : "M0 102 C 60 95, 110 78, 175 86 C 235 92, 275 42, 330 58 C 395 76, 460 48, 540 62"
                    }
                    fill="none"
                    stroke="#fff5e1"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>

              <div className="mt-5 divide-y divide-[#fff5e1]/[0.08] border border-[#fff5e1]/[0.1] bg-[#000000]">
                {[
                  {
                    tag: "INGEST",
                    msg: "Zeek & Suricata telemetry synchronized across edge collectors",
                    status: "VERIFIED",
                  },
                  {
                    tag: "TRUST",
                    msg: "Sensor Trust Engine confirmed collector continuity",
                    status: "NOMINAL",
                  },
                  {
                    tag: "ARC",
                    msg: "Policy boundary evaluated on lateral anomaly pattern",
                    status: "STAGED",
                  },
                ].map((row) => (
                  <div
                    key={row.msg}
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="border border-[#8b0d1a] bg-[#8b0d1a]/25 px-2 py-0.5 font-mono text-[10px] text-[#fff5e1]">
                        {row.tag}
                      </span>
                      <span className="text-[#b5a79e]">{row.msg}</span>
                    </div>
                    <span className="font-mono text-[10px] text-[#8a7f78]">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[#fff5e1]/[0.08] lg:col-span-5">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-[#d94151]" />
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#fff5e1]">
                      Threat Intelligence Panel
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-[#d94151]">
                    CORRELATION
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#9e948d]">
                  Correlates multi-protocol network observations with sensor
                  trust metadata so analysts inspect verified context rather
                  than isolated noise.
                </p>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-[#d94151]" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#fff5e1]">
                    Active Alerts (Sample)
                  </h3>
                </div>
                <div className="mt-3.5 space-y-2.5">
                  <div className="flex items-center justify-between border border-[#8b0d1a] bg-[#8b0d1a]/20 px-3.5 py-2.5 text-xs">
                    <span className="text-[#fff5e1]">
                      Anomalous east-west SMB probe pattern
                    </span>
                    <span className="font-mono text-[10px] text-[#d94151]">
                      STAGE 2
                    </span>
                  </div>
                  <div className="flex items-center justify-between border border-[#fff5e1]/[0.1] bg-[#000000] px-3.5 py-2.5 text-xs">
                    <span className="text-[#b5a79e]">
                      Watchdog sweep: collector heartbeat check
                    </span>
                    <span className="font-mono text-[10px] text-[#fff5e1]">
                      CLEARED
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-[#fff5e1]" />
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#fff5e1]">
                      Response Activity
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-[#8a7f78]">
                    ARC LOG
                  </span>
                </div>
                <div className="mt-4 space-y-2.5 text-xs text-[#b5a79e]">
                  <div className="flex items-center justify-between border-b border-[#fff5e1]/[0.08] pb-2">
                    <span>Safety conditions verified</span>
                    <span className="font-mono text-[#fff5e1]">PASS</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Graduated containment scope</span>
                    <span className="font-mono text-[#d94151]">TARGETED</span>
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

function ConsoleMetric({
  icon,
  label,
  value,
  subtext,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtext: string;
}) {
  return (
    <div className="p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a7f78]">
          {label}
        </span>
        {icon}
      </div>
      <div className="mt-3 font-[family-name:var(--font-display)] text-xl font-normal text-[#fff5e1]">
        {value}
      </div>
      <p className="mt-1 text-xs text-[#9e948d]">{subtext}</p>
    </div>
  );
}
