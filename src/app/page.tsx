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

export default function HomePage() {
  return (
    <main className="relative min-h-screen flex flex-col bg-white text-zinc-950 dark:bg-[#050507] dark:text-white">
      <Preloader />
      <Navbar />
      <HeroSection />
      <section id="about" className="relative">
        <AboutFocusStats />
        <FeatureCubesSection />
        <ProjectsSpotlight />
        <JourneyAndCerts />
        <TelemetrySection />
      </section>
      <GalleryAndStories />
      <Footer />
    </main>
  );
}
