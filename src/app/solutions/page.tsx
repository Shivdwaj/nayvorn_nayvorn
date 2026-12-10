import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { AudienceSection } from "@/components/home/AudienceSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { Building2, Shield, FlaskConical } from "lucide-react";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "How NetrIQ serves SMEs, enterprise security teams, SOCs, MSSPs, network administrators, and cybersecurity research environments.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="SOLUTIONS"
        title="Designed for Defenders Across Every Operational Scale."
        description="From lean security teams needing high-confidence network visibility to SOCs, MSSPs, and research labs validating autonomous defense, NetrIQ adapts to real-world operational constraints."
        primaryCta={{ label: "Discuss Your Environment", href: "/contact" }}
        secondaryCta={{ label: "View Architecture", href: "/technology" }}
      />

      <section className="border-b border-[#8b0d1a]/40 bg-[#000000] py-20 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="border border-[#8b0d1a]/50 divide-y divide-[#fff5e1]/[0.1]">
            <div
              id="enterprise"
              className="scroll-mt-24 grid gap-8 bg-[#080203] p-7 sm:p-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#d94151]">
                  <Building2 className="h-4 w-4" />
                  <span>ENTERPRISE &amp; SME SECURITY</span>
                </div>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#fff5e1] sm:text-3xl">
                  High-Confidence Visibility Without Operational Disruption
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9e948d] sm:text-base">
                  Growing businesses and large enterprises alike need clear network
                  intelligence and controlled response. NetrIQ pairs Suricata and
                  Zeek ingestion with safety-gated staged containment so teams
                  contain real threats without taking critical workflows offline.
                </p>
              </div>
              <div className="lg:col-span-4 border border-[#8b0d1a]/50 bg-[#000000] p-5 text-xs text-[#b5a79e] space-y-2.5">
                <div className="font-mono text-[#fff5e1]">KEY OUTCOMES</div>
                <div>• Unified telemetry across network segments</div>
                <div>• Policy-aligned staged containment</div>
                <div>• Continuous watchdog environment checks</div>
              </div>
            </div>

            <div
              id="soc-mssp"
              className="scroll-mt-24 grid gap-8 bg-[#080203] p-7 sm:p-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#d94151]">
                  <Shield className="h-4 w-4" />
                  <span>SOC &amp; MSSP OPERATIONS</span>
                </div>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#fff5e1] sm:text-3xl">
                  Trusted Telemetry and Auditable Autonomous Decisions
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9e948d] sm:text-base">
                  Security Operations Centers and Managed Security Service
                  Providers depend on telemetry they can stand behind. NetrIQ
                  surfaces sensor reliability via the Sensor Trust Engine and
                  logs every ARC decision and containment stage for full review.
                </p>
              </div>
              <div className="lg:col-span-4 border border-[#8b0d1a]/50 bg-[#000000] p-5 text-xs text-[#b5a79e] space-y-2.5">
                <div className="font-mono text-[#fff5e1]">KEY OUTCOMES</div>
                <div>• Early detection of degraded or altered sensors</div>
                <div>• Structured threat intelligence correlation</div>
                <div>• Auditable ARC &amp; Response Engine timelines</div>
              </div>
            </div>

            <div
              id="research"
              className="scroll-mt-24 grid gap-8 bg-[#080203] p-7 sm:p-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#d94151]">
                  <FlaskConical className="h-4 w-4" />
                  <span>RESEARCH &amp; VALIDATION LABS</span>
                </div>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#fff5e1] sm:text-3xl">
                  Adversarial Resilience Testing Under Controlled Scenarios
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9e948d] sm:text-base">
                  Security engineering and research teams can exercise NetrIQ
                  against adversarial test scenarios to observe sensor trust
                  thresholds, watchdog sweeps, and staged containment behavior in
                  realistic conditions.
                </p>
              </div>
              <div className="lg:col-span-4 border border-[#8b0d1a]/50 bg-[#000000] p-5 text-xs text-[#b5a79e] space-y-2.5">
                <div className="font-mono text-[#fff5e1]">KEY OUTCOMES</div>
                <div>• Structured adversarial testing workflows</div>
                <div>• Observable ARC safety-gate verification</div>
                <div>• Control-plane self-defense validation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AudienceSection />
      <FinalCtaSection />
    </>
  );
}
