import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import ProjectCard from "@/components/ProjectCard";
import { FEATURED_PROJECTS, PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description: `Featured AI, computer vision, backend, and machine learning projects by ${PROFILE.name}.`,
};

export default function ProjectsIndexPage() {
  return (
    <div className="min-h-screen bg-[#07090C] text-[#F5F7FA] font-sans selection:bg-[#2ED9A0] selection:text-black">
      <SiteNav />

      <main className="pt-28 pb-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#2ED9A0] hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Featured Projects
          </h1>
          <p className="text-[#7D8793] text-base sm:text-lg max-w-2xl">
            Production AI, computer vision, smart-sensor ML, test automation, and backend
            integration work.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </main>
    </div>
  );
}
