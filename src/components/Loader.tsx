"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

export default function Loader({ onLoaded }: { onLoaded: () => void }) {
  const [visible, setVisible] = useState(true);
  const [statusText, setStatusText] = useState("INITIALIZING AI PORTFOLIO...");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("portfolio_intro_seen") === "1";
    } catch {
      seen = false;
    }

    if (seen) {
      const quickTimer = setTimeout(() => {
        setVisible(false);
        onLoaded();
      }, 0);
      return () => clearTimeout(quickTimer);
    }

    const t1 = setTimeout(() => setStatusText("SYSTEM READY."), 380);
    const t2 = setTimeout(() => {
      gsap.to(".loader-container", {
        opacity: 0,
        duration: 0.45,
        ease: "power2.inOut",
        onComplete: () => {
          try {
            sessionStorage.setItem("portfolio_intro_seen", "1");
          } catch {
            // Ignore storage access errors
          }
          setVisible(false);
          onLoaded();
        },
      });
    }, 750);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onLoaded]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="loader-container fixed inset-0 z-50 flex items-center justify-center bg-background text-primary font-mono text-xs sm:text-sm tracking-widest uppercase"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-t-2 border-primary border-solid rounded-full animate-spin" />
        <div>{statusText}</div>
      </div>
    </div>
  );
}
