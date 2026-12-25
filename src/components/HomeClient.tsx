"use client";

import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutFocusStats from "@/components/AboutFocusStats";
import FeatureCubesSection from "@/components/FeatureCubesSection";
import ProjectsSpotlight from "@/components/ProjectsSpotlight";
import JourneyAndCerts from "@/components/JourneyAndCerts";
import TelemetrySection from "@/components/TelemetrySection";
import GalleryAndStories from "@/components/GalleryAndStories";
import Footer from "@/components/Footer";
import { useContent } from "@/context/ContentContext";

export default function HomeClient() {
  const { content } = useContent();
  const v = content.sectionVisibility;

  return (
    <main className="relative min-h-screen flex flex-col bg-white text-zinc-950 dark:bg-[#050507] dark:text-white">
      {v.preloader && <Preloader />}
      <Navbar />
      {v.hero && <HeroSection />}
      <section id="about" className="relative">
        <AboutFocusStats
          showCoreFocus={v.coreFocus}
          showStatsAndAbout={v.statsAndAbout}
        />
        {v.featureCubes && <FeatureCubesSection />}
        {v.featuredProjects && <ProjectsSpotlight />}
        <JourneyAndCerts
          showJourney={v.journey}
          showCertifications={v.certifications}
        />
        <TelemetrySection
          showTelemetry={v.telemetry}
          showArchitectingBox={v.architectingBox}
        />
      </section>
      <GalleryAndStories
        showGallery={v.gallery}
        showLatestStories={v.latestStories}
        showCta={v.ctaAndMarquees}
      />
      {v.footer && <Footer />}
    </main>
  );
}
