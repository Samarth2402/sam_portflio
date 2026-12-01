import Link from "next/link";
import { ArrowRight, ExternalLink, Lock, Layers } from "lucide-react";
import type { FeaturedProject } from "@/data/portfolio";

interface ProjectCardProps {
  project: FeaturedProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const indexLabel = String(project.order).padStart(2, "0");

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#11151A]/75 backdrop-blur-md p-6 md:p-7 hover:border-[#2ED9A0]/50 transition-all duration-300">
      <div>
        {/* Top Metadata */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="text-xs font-mono text-[#8B5CF6] tracking-widest">
            PROJECT {indexLabel}
          </span>
          {project.accessType === "auth-required" ? (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-400/25 text-amber-300">
              <Lock size={11} aria-hidden="true" />
              Auth Portal
            </span>
          ) : project.accessType === "private" ? (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#7D8793]">
              <Lock size={11} aria-hidden="true" />
              Internal / No Public URL
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#2ED9A0]/10 border border-[#2ED9A0]/25 text-[#2ED9A0]">
              Live Deployment
            </span>
          )}
        </div>

        {/* Category */}
        <p className="text-xs font-mono text-[#2ED9A0] tracking-wide mb-2">
          {project.category}
        </p>

        {/* Title */}
        <h4 className="text-xl md:text-2xl font-bold text-[#F5F7FA] group-hover:text-[#2ED9A0] transition-colors leading-snug mb-3">
          {project.title}
        </h4>

        {/* System Flow / Media Preview Box */}
        <div className="mb-4 rounded-lg border border-white/10 bg-[#07090C]/80 p-3.5">
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#7D8793] mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-[#8B5CF6]">
              <Layers size={12} aria-hidden="true" />
              ARCHITECTURE PIPELINE
            </span>
            <span>NO FABRICATED PREVIEW</span>
          </div>
          <p className="text-xs font-mono text-[#F5F7FA]/85 leading-relaxed">
            {project.architectureFlow}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm text-[#7D8793] leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Contribution Callout */}
        <div className="mb-4 rounded-lg border-l-2 border-[#2ED9A0] bg-[#07090C]/50 px-3.5 py-2.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#2ED9A0] mb-0.5">
            My Contribution
          </div>
          <div className="text-xs sm:text-sm text-[#F5F7FA]/90 font-medium">
            {project.contributionSummary}
          </div>
        </div>

        {/* Key Highlights */}
        <div className="mb-5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#7D8793] mb-2">
            Key Capabilities
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.highlights.slice(0, 4).map((item) => (
              <span
                key={item}
                className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-[#F5F7FA]/80 border border-white/5"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div>
        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5 pt-4 border-t border-white/10">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#07090C] border border-white/10 text-[#7D8793]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2ED9A0] text-[#07090C] text-xs font-bold font-mono tracking-wider uppercase hover:bg-[#8B5CF6] hover:text-white transition-colors"
          >
            <span>View Details</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/15 text-[#F5F7FA] text-xs font-mono tracking-wider uppercase hover:border-[#2ED9A0]/60 hover:text-[#2ED9A0] transition-colors"
            >
              <span>{project.liveActionLabel ?? "Live Project"}</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-[#7D8793]">
              No public URL
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
