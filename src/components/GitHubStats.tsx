import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { PROFILE } from "@/data/portfolio";

const FOCUS_TRACKS = [
  {
    label: "Computer Vision & Real-Time Detection",
    detail: "YOLO, OpenCV, IP camera streams, coordinate mapping",
  },
  {
    label: "Applied ML & Sensor Analytics",
    detail: "Scikit-learn, SVM, Random Forest, BLE motion telemetry",
  },
  {
    label: "Python Backend & Telemetry APIs",
    detail: "FastAPI, Flask, PostgreSQL, MongoDB, MySQL, REST",
  },
  {
    label: "NLP, LLM Integration & AI Agents",
    detail: "TF-IDF, resume parsing, Gemini & Groq APIs, ADB automation",
  },
];

export default function GitHubStats() {
  return (
    <div className="w-full bg-[#11151A]/85 rounded-xl border border-white/10 p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest uppercase text-[#7D8793]">
          <GitHubIcon className="w-4 h-4 text-[#2ED9A0]" />
          <span>Engineering Focus &amp; Open Source</span>
        </div>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#2ED9A0] hover:text-white transition-colors"
        >
          <span>github.com/Samarth2402</span>
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FOCUS_TRACKS.map((track) => (
          <div
            key={track.label}
            className="rounded-lg border border-white/10 bg-[#07090C]/70 p-4"
          >
            <div className="text-sm font-semibold text-[#F5F7FA] mb-1.5">
              {track.label}
            </div>
            <p className="text-xs font-mono text-[#7D8793] leading-relaxed">
              {track.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
