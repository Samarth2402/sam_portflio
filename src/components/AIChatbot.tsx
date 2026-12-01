"use client";

import { useState, useRef, useEffect } from "react";
import { X, Terminal as TerminalIcon, Send } from "lucide-react";
import gsap from "gsap";
import {
  PROFILE,
  EXPERIENCE,
  FEATURED_PROJECTS,
  EDUCATION,
} from "@/data/portfolio";

function buildAssistantReply(rawQuery: string): string {
  const query = rawQuery.toLowerCase();

  if (query.includes("resume") || query.includes("cv") || query.includes("download")) {
    return `You can download Samarth's latest resume PDF directly from the header or Hero section (${PROFILE.resumeFilename}).`;
  }

  if (query.includes("pickvision") || query.includes("padel")) {
    return "PickVision is a Padel & Pickleball sports analytics platform. Samarth built the Python/FastAPI backend and dashboard integration for match telemetry APIs, player KPIs, shot events, rallies, and tactical radar data.";
  }

  if (query.includes("bowling") || query.includes("unity") || query.includes("funzone")) {
    return "Interactive Bowling is a real-time camera-based bowling ball detection system using YOLO and OpenCV, mapping ball coordinates to Unity for interactive projector animations.";
  }

  if (query.includes("vyroiq") || query.includes("pickleball") || query.includes("sensor")) {
    return "VyroIQ is a smart pickleball paddle sensor platform. Samarth developed the ML algorithms, sensor-data processing, and classification workflows to classify pickleball shot types.";
  }

  if (query.includes("kart") || query.includes("rfid") || query.includes("accident")) {
    return "The Go-Karting Safety & Race Analytics Platform uses OpenCV/CV for accident and stopped-kart monitoring alongside RFID tracking and REST APIs for lap timing and race analytics.";
  }

  if (query.includes("test") || query.includes("mobile") || query.includes("game") || query.includes("adb")) {
    return "The AI-Powered Mobile Game Testing Platform uses Python, FastAPI, Gemini AI agents, ADB, and Genymotion to automate Android game test-case generation, execution, and result collection.";
  }

  if (query.includes("svm") || query.includes("scout") || query.includes("recruit")) {
    return "SVM Scout is an AI recruitment & assessment platform built with Python, Flask, MySQL, TF-IDF, SVM, and Groq API for resume parsing, skill extraction, and candidate-job matching.";
  }

  if (query.includes("skill") || query.includes("stack") || query.includes("tech")) {
    return "Core stack: Python, FastAPI, Flask, Django, OpenCV, YOLO, PyTorch, Scikit-learn, SVM, TF-IDF, Groq/LLM APIs, AI Agents, ADB/Genymotion, PostgreSQL, MongoDB, MySQL, and RFID/sensor data processing.";
  }

  if (query.includes("experience") || query.includes("work") || query.includes("capermint") || query.includes("isoftrend")) {
    const current = EXPERIENCE[0];
    const previous = EXPERIENCE[1];
    return `Samarth has nearly 2 years of experience: currently AI/ML Engineer at ${current.company} (${current.period}), and previously AI/ML Engineer at ${previous.company} (${previous.period}).`;
  }

  if (query.includes("project") || query.includes("build") || query.includes("portfolio")) {
    const names = FEATURED_PROJECTS.map((p) => p.shortTitle).join(", ");
    return `Featured projects include ${names}. Click 'View Details' on any project card to see architecture, contributions, and live links.`;
  }

  if (query.includes("education") || query.includes("degree") || query.includes("mca") || query.includes("bca")) {
    return `${EDUCATION[0].degree} from ${EDUCATION[0].institution} (${EDUCATION[0].year}), and ${EDUCATION[1].degree} from ${EDUCATION[1].institution} (${EDUCATION[1].year}).`;
  }

  if (query.includes("contact") || query.includes("email") || query.includes("hire") || query.includes("phone")) {
    return `You can reach ${PROFILE.name} at ${PROFILE.email}, call ${PROFILE.phone}, or connect on LinkedIn (linkedin.com/in/samarth-solanki1902).`;
  }

  if (query.includes("who") || query.includes("about") || query.includes("samarth")) {
    return `${PROFILE.name} is an ${PROFILE.title} based in ${PROFILE.location}, specializing in Machine Learning, Computer Vision, Applied AI, and Python Backend systems.`;
  }

  return "Ask me about Samarth's experience, skills, education, resume, or any project (PickVision, Interactive Bowling, VyroIQ, Go-Karting Safety, Mobile Game Testing, SVM Scout).";
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "system" | "user"; text: string }[]>([
    { role: "system", text: "SYSTEM INITIALIZED." },
    {
      role: "system",
      text: "Ask me about Samarth's AI/ML experience, technical stack, resume, or featured projects.",
    },
  ]);
  const chatRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen && chatRef.current) {
      gsap.fromTo(
        chatRef.current,
        { y: 36, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" }
      );
    }
  }, [isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "system", text: buildAssistantReply(userMsg) },
      ]);
    }, 250);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open portfolio AI assistant"
        className={`fixed bottom-6 right-6 z-40 bg-[#11151A] border border-[#2ED9A0]/50 text-[#2ED9A0] p-3.5 rounded-full shadow-[0_0_20px_rgba(46,217,160,0.2)] hover:bg-[#2ED9A0]/15 hover:scale-105 transition-all duration-300 ${
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <TerminalIcon size={22} aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          ref={chatRef}
          role="dialog"
          aria-label="Portfolio Assistant"
          className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] max-w-sm bg-[#030507]/95 backdrop-blur-xl border border-white/15 shadow-2xl rounded-xl overflow-hidden flex flex-col font-mono text-sm"
        >
          <div className="bg-[#11151A] border-b border-white/10 p-4 flex justify-between items-center">
            <div className="flex items-center gap-2 text-[#2ED9A0]">
              <TerminalIcon size={16} aria-hidden="true" />
              <span className="font-bold tracking-widest text-xs">
                SAMARTH_AI.sh
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close portfolio assistant"
              className="text-[#7D8793] hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex-1 p-4 h-64 overflow-y-auto flex flex-col gap-3 text-xs leading-relaxed">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "system" && (
                  <span className="text-[#2ED9A0] shrink-0">&gt;</span>
                )}
                <div
                  className={`max-w-[85%] ${
                    msg.role === "user"
                      ? "text-[#F5F7FA] bg-white/5 px-3 py-1.5 rounded-lg"
                      : "text-[#7D8793]"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSend}
            className="border-t border-white/10 p-3.5 bg-[#11151A]/60 flex items-center gap-2"
          >
            <span className="text-[#2ED9A0]">&gt;</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, resume..."
              className="bg-transparent border-none outline-none flex-1 text-xs text-white placeholder:text-[#7D8793]/60"
              autoFocus
            />
            <button
              type="submit"
              aria-label="Send message"
              className="text-[#2ED9A0] hover:text-white transition-colors p-1"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
