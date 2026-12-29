"use client";

import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TypeGardenHero from "@/components/TypeGardenHero";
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
  const anyVisible =
    v.hero ||
    v.coreFocus ||
    v.statsAndAbout ||
    v.featureCubes ||
    v.featuredProjects ||
    v.journey ||
    v.certifications ||
    v.telemetry ||
    v.architectingBox ||
    v.gallery ||
    v.latestStories ||
    v.ctaAndMarquees;

  return (
    <main className="relative min-h-screen flex flex-col bg-white text-zinc-950 dark:bg-[#050507] dark:text-white">
      {v.preloader && <Preloader />}
      <Navbar />
      {!anyVisible && (
        <section className="flex-1 min-h-[70vh] flex flex-col items-center justify-center px-6 pt-28 text-center">
          <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-500">
            Portfolio Paused
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            All sections are currently hidden
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Re-enable any section from the Admin Panel to display it here.
          </p>
        </section>
      )}
      {v.hero &&
        (content.heroVariant === "garden" ? (
          <div className="sticky top-0 z-0">
            <TypeGardenHero
              headline={content.garden.headline}
              eyebrow="AI & Data Science Engineer"
              darkFlowerStyle={content.garden.darkFlowerStyle}
              lightFlowerStyle={content.garden.lightFlowerStyle}
              darkTokens={content.garden.dark}
              lightTokens={content.garden.light}
              showControls={true}
              showPortfolioChrome={true}
            />
          </div>
        ) : (
          <HeroSection />
        ))}
      <section
        id="about"
        className="relative z-10 bg-white dark:bg-[#050507] shadow-[0_-25px_70px_rgba(0,0,0,0.2)] dark:shadow-[0_-25px_70px_rgba(0,0,0,0.65)]"
      >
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
