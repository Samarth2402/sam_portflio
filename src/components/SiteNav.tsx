"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

export default function SiteNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/5 bg-[#07090C]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-18 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-bold tracking-[0.22em] text-xs sm:text-sm text-[#F5F7FA] hover:text-[#2ED9A0] transition-colors whitespace-nowrap"
        >
          {PROFILE.shortName}.
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-mono tracking-widest uppercase text-[#7D8793] hover:text-[#2ED9A0] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#2ED9A0]/40 bg-[#2ED9A0]/10 text-[#2ED9A0] text-xs font-mono tracking-wider uppercase hover:bg-[#2ED9A0] hover:text-[#07090C] transition-colors"
          >
            <Download size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg border border-white/10 text-[#F5F7FA] hover:border-[#2ED9A0]/50 hover:text-[#2ED9A0] transition-colors"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#07090C]/95 backdrop-blur-xl px-6 py-6">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-4"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-mono tracking-widest uppercase text-[#F5F7FA] hover:text-[#2ED9A0] py-1 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#2ED9A0] text-[#07090C] text-xs font-bold font-mono tracking-widest uppercase hover:bg-[#8B5CF6] hover:text-white transition-colors"
            >
              <Download size={14} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
