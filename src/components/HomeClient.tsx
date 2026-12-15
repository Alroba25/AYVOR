"use client";

import React, { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { PageIntroLoader } from "@/components/ui/PageIntroLoader";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { CursorAura } from "@/components/ui/CursorAura";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { CapabilitiesStrip } from "@/components/sections/CapabilitiesStrip";
import { AboutSection } from "@/components/sections/AboutSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { AiArchitectureSection } from "@/components/sections/AiArchitectureSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TechnologyEcosystemSection } from "@/components/sections/TechnologyEcosystemSection";
import { WhyAyvorSection } from "@/components/sections/WhyAyvorSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Footer } from "@/components/sections/Footer";
import { ProjectInquiryModal } from "@/components/sections/ProjectInquiryModal";

export function HomeClient() {
  const [modalOpen, setModalOpen] = useState(false);

  // Strip any existing #hash from the URL on load so the address bar always stays clean
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-ivory text-charcoal">
        <PageIntroLoader />
        <ScrollProgressBar />
        <CursorAura />
        <Navbar onStartProject={() => setModalOpen(true)} />

        <main>
          <HeroSection onStartProject={() => setModalOpen(true)} />
          <CapabilitiesStrip />
          <AboutSection />
          <SolutionsSection />
          <AiArchitectureSection />
          <ProcessSection />
          <TechnologyEcosystemSection />
          <WhyAyvorSection />
          <FinalCtaSection onStartProject={() => setModalOpen(true)} />
        </main>

        <Footer />

        <ProjectInquiryModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
