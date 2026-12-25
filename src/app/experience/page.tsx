import type { Metadata } from "next";
import ExperienceClient from "./ExperienceClient";

export const metadata: Metadata = {
  title: "Experience | Portfolio",
  description:
    "Merging technical precision with creative vision. A curated timeline of my professional journey, from foundational code to AI solutions.",
};

export default function ExperiencePage() {
  return <ExperienceClient />;
}
