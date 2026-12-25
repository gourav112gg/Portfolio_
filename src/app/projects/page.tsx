import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects | Portfolio",
  description:
    "A curated showcase of technical innovation and creative engineering across AI, Software Architecture, Blockchain, and Data.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
