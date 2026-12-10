import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { ShieldCheck, Cpu, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with the Nayvorn team to discuss NetrIQ architecture, sensor trust validation, and controlled autonomous defense.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT NAYVORN"
        title="Speak With the Team Behind NetrIQ."
        description="Reach out to discuss how NetrIQ's telemetry ingestion, Sensor Trust Engine, and ARC staged containment align with your security operations."
      />

      <section className="bg-[#000000] py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <div className="border border-[#8b0d1a]/55 bg-[#080203] p-7 sm:p-8">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#d94151]">
                Discussion Topics
              </div>
              <div className="mt-6 space-y-6 divide-y divide-[#fff5e1]/[0.1]">
                <div className="flex items-start gap-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#d94151]" />
                  <div>
                    <h2 className="text-sm font-semibold text-[#fff5e1]">
                      Sensor Ingestion &amp; Trust Architecture
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9e948d]">
                      How NetrIQ integrates Suricata and Zeek telemetry and
                      validates sensor integrity continuously.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-6">
                  <Cpu className="mt-0.5 h-5 w-5 shrink-0 text-[#fff5e1]" />
                  <div>
                    <h2 className="text-sm font-semibold text-[#fff5e1]">
                      ARC &amp; Staged Containment Policies
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9e948d]">
                      Configuring policy guardrails and graduated containment
                      stages tailored to operational safety conditions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-6">
                  <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#d94151]" />
                  <div>
                    <h2 className="text-sm font-semibold text-[#fff5e1]">
                      Self-Defense &amp; Adversarial Evaluation
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9e948d]">
                      Understanding control-plane protection and adversarial
                      testing workflows in lab or operational environments.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
