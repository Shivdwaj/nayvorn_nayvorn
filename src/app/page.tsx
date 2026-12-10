import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { ProblemSection } from "@/components/home/ProblemSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { ArchitectureSection } from "@/components/home/ArchitectureSection";
import { DifferentiatorsSection } from "@/components/home/DifferentiatorsSection";
import { AutonomousDemoSection } from "@/components/home/AutonomousDemoSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <CapabilitiesSection />
      <ArchitectureSection />
      <DifferentiatorsSection />
      <AutonomousDemoSection />
    </>
  );
}
