"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import TypeGardenHero from "@/components/TypeGardenHero";
import { useContent } from "@/context/ContentContext";
import { DEFAULT_GARDEN_SETTINGS } from "@/lib/cms-types";

export default function GardenPreviewPage() {
  const { content } = useContent();
  const g = content.garden ?? DEFAULT_GARDEN_SETTINGS;

  return (
    <main className="min-h-screen">
      <Navbar />
      <TypeGardenHero
        headline={g.headline}
        eyebrow="AI & Data Science Engineer"
        darkFlowerStyle={g.darkFlowerStyle}
        lightFlowerStyle={g.lightFlowerStyle}
        darkTokens={g.dark}
        lightTokens={g.light}
        showControls={true}
        showPortfolioChrome={true}
      />
    </main>
  );
}
