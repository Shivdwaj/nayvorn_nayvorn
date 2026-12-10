import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { DashboardPreviewSection } from "@/components/home/DashboardPreviewSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "NetrIQ Platform",
  description:
    "Explore the NetrIQ cybersecurity platform by Nayvorn: sensor ingestion, Sensor Trust Engine, Watchdog Sweeps, ARC, staged containment, self-defense, and adversarial testing.",
};

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="NETRIQ PLATFORM"
        title="Intelligence Behind Every Defense."
        description="NetrIQ transforms raw network activity into actionable security intelligence while validating sensor integrity, monitoring environment health, and governing staged autonomous threat containment."
        primaryCta={{ label: "Contact Our Team", href: "/contact" }}
        secondaryCta={{ label: "Explore Technology", href: "/technology" }}
      />
      <CapabilitiesSection mode="expanded" />
      <DashboardPreviewSection />
      <FinalCtaSection />
    </>
  );
}
