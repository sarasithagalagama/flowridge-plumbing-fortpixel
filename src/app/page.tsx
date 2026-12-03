import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedServicesSection } from "@/components/sections/FeaturedServicesSection";
import { EstimatorPreviewSection } from "@/components/sections/EstimatorPreviewSection";
import { AboutApproachSection } from "@/components/sections/AboutApproachSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedServicesSection />
      <EstimatorPreviewSection />
      <AboutApproachSection />
      <HowItWorksSection />
      <FinalCtaSection />
    </>
  );
}
