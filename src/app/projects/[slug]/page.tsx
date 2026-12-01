import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Layers,
  Lock,
  ShieldAlert,
} from "lucide-react";
import SiteNav from "@/components/SiteNav";
import {
  FEATURED_PROJECTS,
  PROFILE,
  getProjectBySlug,
} from "@/data/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: `${project.contributionSummary} — ${project.description}`,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = FEATURED_PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIdx > 0 ? FEATURED_PROJECTS[currentIdx - 1] : null;
  const nextProject =
    currentIdx < FEATURED_PROJECTS.length - 1
      ? FEATURED_PROJECTS[currentIdx + 1]
      : null;

  return (
    <div className="min-h-screen bg-[#07090C] text-[#F5F7FA] font-sans selection:bg-[#2ED9A0] selection:text-black">
      <SiteNav />

      <main className="pt-28 pb-24 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#2ED9A0] hover:text-white transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <span className="text-xs font-mono text-[#7D8793]">
            FEATURED PROJECT {String(project.order).padStart(2, "0")} / 06
          </span>
        </div>

        {/* Header */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-mono text-[#8B5CF6] tracking-wider uppercase">
              {project.category}
            </span>
            {project.accessType === "auth-required" && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-400/25 text-amber-300">
                <Lock size={11} aria-hidden="true" />
                Authentication Required
              </span>
            )}
            {project.accessType === "private" && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#7D8793]">
                <Lock size={11} aria-hidden="true" />
                No Public URL
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-6">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[#7D8793] leading-relaxed max-w-3xl">
            {project.description}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#2ED9A0] text-[#07090C] font-bold font-mono text-xs sm:text-sm tracking-widest uppercase py-3.5 px-7 rounded-full hover:bg-[#8B5CF6] hover:text-white transition-colors duration-300"
              >
                <span>{project.liveActionLabel ?? "Live Project"}</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 border border-white/15 bg-[#11151A] text-[#7D8793] font-mono text-xs tracking-widest uppercase py-3 px-6 rounded-full">
                <Lock size={14} aria-hidden="true" />
                <span>Private / Internal System</span>
              </span>
            )}

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center gap-2 border border-[#2ED9A0]/40 bg-[#2ED9A0]/10 text-[#2ED9A0] font-mono text-xs sm:text-sm tracking-widest uppercase py-3.5 px-6 rounded-full hover:bg-[#2ED9A0] hover:text-[#07090C] transition-colors duration-300"
            >
              <Download size={15} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          {project.accessNote && (
            <div className="mt-5 inline-flex items-start gap-2.5 rounded-lg border border-white/10 bg-[#11151A]/75 px-4 py-3 text-xs sm:text-sm text-[#7D8793]">
              <ShieldAlert
                size={16}
                className="text-amber-300 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{project.accessNote}</span>
            </div>
          )}
        </header>

        {/* System Architecture & Media Status */}
        <section className="mb-10 rounded-xl border border-white/10 bg-[#11151A]/80 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-xs font-mono tracking-widest uppercase text-[#8B5CF6] inline-flex items-center gap-2">
              <Layers size={14} aria-hidden="true" />
              System Architecture &amp; Media Preview
            </h2>
            <span className="text-[11px] font-mono text-[#7D8793]">
              {project.mediaNote}
            </span>
          </div>

          <div className="rounded-lg border border-[#2ED9A0]/25 bg-[#07090C] p-5">
            <p className="font-mono text-xs sm:text-sm text-[#2ED9A0] tracking-wide leading-relaxed">
              {project.architectureFlow}
            </p>
          </div>
        </section>

        {/* My Contribution + Highlights */}
        <div className="grid md:grid-cols-12 gap-8 mb-10">
          <section className="md:col-span-7 rounded-xl border border-[#2ED9A0]/25 bg-[#11151A]/70 p-6 sm:p-8">
            <h2 className="text-xs font-mono tracking-widest uppercase text-[#2ED9A0] mb-2">
              My Contribution
            </h2>
            <p className="text-lg font-bold text-[#F5F7FA] mb-5">
              {project.contributionSummary}
            </p>
            <ul className="space-y-3 text-sm sm:text-base text-[#7D8793]">
              {project.contributions.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={16}
                    className="text-[#2ED9A0] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="md:col-span-5 rounded-xl border border-white/10 bg-[#11151A]/70 p-6 sm:p-8">
            <h2 className="text-xs font-mono tracking-widest uppercase text-[#8B5CF6] mb-5">
              Key Features &amp; Highlights
            </h2>
            <ul className="space-y-2.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="rounded-lg border border-white/10 bg-[#07090C]/70 px-3.5 py-2.5 text-sm text-[#F5F7FA]/90"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Technology Stack */}
        <section className="rounded-xl border border-white/10 bg-[#11151A]/70 p-6 sm:p-8 mb-14">
          <h2 className="text-xs font-mono tracking-widest uppercase text-[#7D8793] mb-4">
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs sm:text-sm font-mono px-3.5 py-1.5 rounded-lg bg-[#07090C] border border-white/10 text-[#F5F7FA]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Project Pagination"
          className="pt-8 border-t border-white/10 grid sm:grid-cols-2 gap-4"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group rounded-xl border border-white/10 bg-[#11151A]/60 p-5 hover:border-[#2ED9A0]/50 transition-colors"
            >
              <div className="text-xs font-mono text-[#7D8793] mb-1 inline-flex items-center gap-1.5">
                <ArrowLeft size={13} aria-hidden="true" />
                <span>Previous Project</span>
              </div>
              <div className="font-bold text-[#F5F7FA] group-hover:text-[#2ED9A0] transition-colors">
                {prevProject.shortTitle}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group rounded-xl border border-white/10 bg-[#11151A]/60 p-5 sm:text-right hover:border-[#2ED9A0]/50 transition-colors"
            >
              <div className="text-xs font-mono text-[#7D8793] mb-1 inline-flex items-center gap-1.5 sm:justify-end">
                <span>Next Project</span>
                <ArrowRight size={13} aria-hidden="true" />
              </div>
              <div className="font-bold text-[#F5F7FA] group-hover:text-[#2ED9A0] transition-colors">
                {nextProject.shortTitle}
              </div>
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
