"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  ArrowRight,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import Loader from "@/components/Loader";
import SiteNav from "@/components/SiteNav";
import NeuralBackground from "@/components/NeuralBackground";
import ProjectCard from "@/components/ProjectCard";
import GitHubStats from "@/components/GitHubStats";
import JourneyLine from "@/components/JourneyLine";
import {
  PROFILE,
  EXPERIENCE,
  FEATURED_PROJECTS,
  OTHER_PROJECTS,
  SKILL_GROUPS,
  EDUCATION,
} from "@/data/portfolio";

export default function HomePage() {
  const [loaded, setLoaded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loaded || !contentRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const sections = contentRef.current.querySelectorAll(".reveal-section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(entry.target, {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: "power3.out",
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        gsap.set(sec, { y: 28, opacity: 0 });
        observer.observe(sec);
      }
    });

    return () => observer.disconnect();
  }, [loaded]);

  return (
    <div className="w-full relative bg-[#07090C] text-[#F5F7FA] min-h-screen font-sans selection:bg-[#2ED9A0] selection:text-black">
      <Loader onLoaded={() => setLoaded(true)} />
      <NeuralBackground />
      <SiteNav />

      <main ref={contentRef} className="relative z-10 w-full">
        {/* 1. Hero Section */}
        <section className="min-h-screen flex flex-col justify-center pt-28 pb-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
          <div className="max-w-5xl">
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#2ED9A0]/30 bg-[#11151A]/80 text-[#2ED9A0] text-xs font-mono tracking-wider mb-6">
              <span>{PROFILE.positioning}</span>
            </div>

            <p className="text-sm sm:text-base font-mono tracking-[0.2em] uppercase text-[#7D8793] mb-3">
              {PROFILE.name} — <span className="text-[#F5F7FA]">{PROFILE.title}</span>
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] text-[#F5F7FA]">
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-6 text-base sm:text-lg md:text-xl text-[#7D8793] max-w-3xl font-light leading-relaxed">
              {PROFILE.heroSubheadline}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2.5 bg-[#2ED9A0] text-[#07090C] font-bold font-mono text-xs sm:text-sm tracking-widest uppercase py-3.5 px-7 rounded-full hover:bg-[#8B5CF6] hover:text-white transition-colors duration-300"
              >
                <span>View Projects</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2.5 border border-[#2ED9A0]/50 bg-[#11151A]/80 text-[#2ED9A0] font-bold font-mono text-xs sm:text-sm tracking-widest uppercase py-3.5 px-7 rounded-full hover:bg-[#2ED9A0]/15 transition-colors duration-300"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 border border-white/15 bg-[#11151A]/60 text-[#F5F7FA] font-mono text-xs sm:text-sm tracking-widest uppercase py-3.5 px-7 rounded-full hover:border-[#8B5CF6] hover:text-[#8B5CF6] transition-colors duration-300"
              >
                <span>Contact Me</span>
              </Link>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-mono text-[#7D8793]">
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} className="text-[#2ED9A0]" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 hover:text-[#2ED9A0] transition-colors"
              >
                <Mail size={14} className="text-[#2ED9A0]" aria-hidden="true" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#2ED9A0] transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5 text-[#2ED9A0]" />
                github.com/Samarth2402
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#2ED9A0] transition-colors"
              >
                <LinkedInIcon className="w-3.5 h-3.5 text-[#2ED9A0]" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        {/* 2. Professional Introduction (About Section) */}
        <section
          id="about"
          className="py-24 px-6 md:px-12 lg:px-24 border-t border-white/5 max-w-7xl mx-auto"
        >
          <div className="reveal-section grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="text-xs font-mono tracking-widest text-[#2ED9A0] mb-4 uppercase">
                Professional Summary
              </h2>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug text-[#F5F7FA]">
                {PROFILE.summaryLead}
              </h3>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono px-5 py-2.5 border border-[#2ED9A0]/50 hover:bg-[#2ED9A0]/10 text-[#2ED9A0] rounded-full transition-colors"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono px-5 py-2.5 border border-white/15 hover:border-[#8B5CF6] text-[#F5F7FA] rounded-full transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {PROFILE.summaryParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[#7D8793] text-base sm:text-lg leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4">
                <div className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] mb-4">
                  Core Engineering Capabilities
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {PROFILE.coreDomains.map((domain) => (
                    <div
                      key={domain}
                      className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#11151A]/70 px-4 py-3 text-sm text-[#F5F7FA]/90"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-[#2ED9A0] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{domain}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 reveal-section">
            <GitHubStats />
          </div>
        </section>

        {/* 3. Technical Expertise (Skills Section) */}
        <section
          id="expertise"
          className="py-24 px-6 md:px-12 lg:px-24 border-t border-white/5 bg-[#11151A]/45 backdrop-blur-sm"
        >
          <div className="reveal-section max-w-7xl mx-auto">
            <div className="mb-14">
              <h2 className="text-xs font-mono tracking-widest text-[#8B5CF6] mb-3 uppercase">
                Technical Expertise
              </h2>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                Skills &amp; Engineering Stack
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-white/10 bg-[#07090C]/75 p-6 hover:border-[#2ED9A0]/40 transition-colors"
                >
                  <h4 className="text-base font-bold text-[#F5F7FA] mb-4 pb-3 border-b border-white/10">
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#11151A] border border-white/10 text-[#7D8793]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Professional Experience */}
        <section
          id="experience"
          className="py-24 px-6 md:px-12 lg:px-24 border-t border-white/5 max-w-7xl mx-auto"
        >
          <div className="reveal-section">
            <div className="mb-14">
              <h2 className="text-xs font-mono tracking-widest text-[#2ED9A0] mb-3 uppercase">
                Professional Experience
              </h2>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                Career Timeline
              </h3>
            </div>

            <div className="relative md:pl-14">
              <JourneyLine />

              <div className="space-y-10">
                {EXPERIENCE.map((exp) => (
                  <div
                    key={`${exp.company}-${exp.period}`}
                    className={`rounded-xl border p-6 sm:p-8 backdrop-blur-md transition-colors ${
                      exp.isCurrent
                        ? "border-[#2ED9A0]/35 bg-[#11151A]/85"
                        : "border-white/10 bg-[#11151A]/60"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                      <div>
                        <h4 className="text-2xl sm:text-3xl font-bold text-[#F5F7FA]">
                          {exp.company}
                        </h4>
                        <p
                          className={`text-base sm:text-lg font-medium mt-1 ${
                            exp.isCurrent ? "text-[#2ED9A0]" : "text-[#8B5CF6]"
                          }`}
                        >
                          {exp.role}
                        </p>
                      </div>
                      <div className="text-xs font-mono tracking-wider text-[#7D8793] sm:text-right">
                        <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-[#07090C]/70 text-[#F5F7FA]/85">
                          {exp.period}
                        </span>
                        <div className="mt-1.5">{exp.location}</div>
                      </div>
                    </div>

                    <ul className="space-y-2.5 text-sm sm:text-base text-[#7D8793]">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-[#2ED9A0] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Featured Projects (Exact 6 in Exact Order) */}
        <section
          id="projects"
          className="py-24 px-6 md:px-12 lg:px-24 border-t border-white/5 bg-[#11151A]/35 backdrop-blur-sm"
        >
          <div className="reveal-section max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <h2 className="text-xs font-mono tracking-widest text-[#2ED9A0] mb-3 uppercase">
                  Featured Projects
                </h2>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                  Production AI &amp; Engineering Work
                </h3>
              </div>
              <p className="text-sm text-[#7D8793] max-w-md">
                Real-world platforms spanning sports telemetry backends, YOLO computer vision,
                smart-sensor ML classification, race safety monitoring, AI test agents, and NLP
                recruitment.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {FEATURED_PROJECTS.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* 6. Other Projects */}
        <section
          id="other-projects"
          className="py-20 px-6 md:px-12 lg:px-24 border-t border-white/5 max-w-7xl mx-auto"
        >
          <div className="reveal-section">
            <div className="mb-10">
              <h2 className="text-xs font-mono tracking-widest text-[#8B5CF6] mb-3 uppercase">
                Other Projects
              </h2>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Additional AI Agents &amp; Automation Workflows
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {OTHER_PROJECTS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/10 bg-[#11151A]/65 p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-mono text-[#2ED9A0]">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#7D8793]">
                        {item.statusNote}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-[#F5F7FA] mb-2.5">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#7D8793] leading-relaxed mb-4">
                      {item.description}
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#7D8793] mb-5">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span className="text-[#2ED9A0]">—</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#07090C] border border-white/10 text-[#7D8793]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Education */}
        <section
          id="education"
          className="py-20 px-6 md:px-12 lg:px-24 border-t border-white/5 bg-[#11151A]/40 backdrop-blur-sm"
        >
          <div className="reveal-section max-w-7xl mx-auto grid md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-4">
              <h2 className="text-xs font-mono tracking-widest text-[#2ED9A0] mb-3 uppercase">
                Education
              </h2>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Academic Background
              </h3>
            </div>

            <div className="md:col-span-8 grid sm:grid-cols-2 gap-6">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-white/10 bg-[#07090C]/80 p-6"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <GraduationCap
                      size={20}
                      className="text-[#2ED9A0]"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-[#8B5CF6]">
                      {edu.year}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-[#F5F7FA] mb-1.5">
                    {edu.degree}
                  </h4>
                  <p className="text-sm text-[#7D8793]">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Contact Section */}
        <section
          id="contact"
          className="py-24 px-6 md:px-12 lg:px-24 border-t border-white/5 max-w-7xl mx-auto"
        >
          <div className="reveal-section rounded-2xl border border-[#2ED9A0]/25 bg-[#11151A]/80 backdrop-blur-md p-8 sm:p-12 md:p-16 text-center">
            <p className="text-xs font-mono tracking-widest uppercase text-[#2ED9A0] mb-4">
              Get In Touch
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Let&apos;s build something{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2ED9A0] to-[#8B5CF6]">
                intelligent.
              </span>
            </h2>
            <p className="text-[#7D8793] text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed mb-10">
              Open to AI/ML Engineer, Computer Vision, and Python Backend opportunities. Reach out
              directly via email, LinkedIn, or download my latest resume.
            </p>

            <div className="flex flex-wrap justify-center items-center gap-4 mb-10">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 bg-[#2ED9A0] text-[#07090C] font-bold font-mono text-xs sm:text-sm tracking-widest uppercase py-3.5 px-7 rounded-full hover:bg-[#8B5CF6] hover:text-white transition-colors duration-300"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Email Me</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-white/15 bg-[#07090C]/60 text-[#F5F7FA] font-bold font-mono text-xs sm:text-sm tracking-widest uppercase py-3.5 px-7 rounded-full hover:border-[#2ED9A0] hover:text-[#2ED9A0] transition-colors duration-300"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>Connect on LinkedIn</span>
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2.5 border border-[#2ED9A0]/40 bg-[#2ED9A0]/10 text-[#2ED9A0] font-bold font-mono text-xs sm:text-sm tracking-widest uppercase py-3.5 px-7 rounded-full hover:bg-[#2ED9A0] hover:text-[#07090C] transition-colors duration-300"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-6 text-xs sm:text-sm font-mono text-[#7D8793]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 hover:text-[#2ED9A0] transition-colors"
              >
                <Mail size={14} aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href="tel:+919924779390"
                className="inline-flex items-center gap-2 hover:text-[#2ED9A0] transition-colors"
              >
                <Phone size={14} aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#2ED9A0] transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>github.com/Samarth2402</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-10 px-6 md:px-12 lg:px-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-bold tracking-[0.22em] text-sm uppercase">
              {PROFILE.name}
            </span>
            <span className="text-[#2ED9A0] font-mono text-xs tracking-widest uppercase">
              {PROFILE.positioning}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#7D8793]">
            <Link href="/#projects" className="hover:text-[#2ED9A0] transition-colors">
              Projects
            </Link>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="hover:text-[#2ED9A0] transition-colors"
            >
              Resume PDF
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2ED9A0] transition-colors"
            >
              GitHub
            </a>
            <span>© 2026 {PROFILE.name}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
