import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { FileText, ArrowRight, ShieldCheck, Cpu, Crosshair, ScanSearch } from "lucide-react";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Architecture briefs and platform documentation covering NetrIQ sensor ingestion, Sensor Trust Engine, ARC staged containment, and adversarial testing.",
};

const RESOURCE_BRIEFS = [
  {
    code: "BRIEF // 01",
    icon: ShieldCheck,
    title: "Why Sensor Trust Matters in Autonomous Defense",
    category: "Telemetry Integrity",
    summary:
      "How unverified Suricata and Zeek telemetry pipelines create silent blind spots—and how NetrIQ's Sensor Trust Engine evaluates collector reliability before triggering defensive actions.",
    href: "/technology#sensor-trust",
    cta: "Read Sensor Trust Overview",
  },
  {
    code: "BRIEF // 02",
    icon: Cpu,
    title: "Inside the Autonomous Response Controller (ARC)",
    category: "Policy & Containment",
    summary:
      "Moving beyond alert fatigue without risking binary network disruption: how ARC combines threat confidence, trust posture, and safety conditions to execute staged containment.",
    href: "/technology#arc",
    cta: "Explore ARC Architecture",
  },
  {
    code: "BRIEF // 03",
    icon: ScanSearch,
    title: "Continuous Assurance with Watchdog Sweeps",
    category: "Operational Health",
    summary:
      "Maintaining visibility into the security environment itself—detecting pipeline drift, degraded collectors, and conditions requiring operator attention.",
    href: "/platform#capabilities",
    cta: "View Watchdog Capabilities",
  },
  {
    code: "BRIEF // 04",
    icon: Crosshair,
    title: "Adversarial Testing & Self-Defense Architecture",
    category: "Resilience Engineering",
    summary:
      "How NetrIQ safeguards its control plane and evaluates defensive response chains against adversarial test scenarios before live incidents strike.",
    href: "/technology#resilience",
    cta: "Inspect Resilience Design",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="RESOURCES & BRIEFS"
        title="Technical Perspectives on Trusted Autonomous Defense."
        description="Architectural guides and capability briefs explaining the engineering principles behind Nayvorn and the NetrIQ platform."
        primaryCta={{ label: "Explore Architecture", href: "/technology" }}
        secondaryCta={{ label: "Request Briefing", href: "/contact" }}
      />

      <section className="bg-[#000000] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid border border-[#8b0d1a]/50 md:grid-cols-2">
            {RESOURCE_BRIEFS.map((brief) => {
              const Icon = brief.icon;
              return (
                <article
                  key={brief.code}
                  className="group relative flex flex-col justify-between border-b border-[#fff5e1]/[0.1] bg-[#080203] p-8 transition-colors hover:bg-[#1a0508] md:odd:border-r"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-[#8b0d1a] opacity-0 transition-opacity group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#d94151]">
                        <FileText className="h-3.5 w-3.5" />
                        <span>{brief.code}</span>
                      </span>
                      <span className="border border-[#8b0d1a]/60 bg-[#000000] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#b5a79e]">
                        {brief.category}
                      </span>
                    </div>

                    <div className="mt-6 flex h-10 w-10 items-center justify-center border border-[#8b0d1a] bg-[#8b0d1a]/25 text-[#fff5e1]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-normal text-[#fff5e1]">
                      {brief.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#9e948d]">
                      {brief.summary}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#fff5e1]/[0.1] pt-5">
                    <Link
                      href={brief.href}
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#fff5e1] hover:text-[#d94151]"
                    >
                      <span>{brief.cta}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
