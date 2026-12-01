"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReducedMotion) return;

    document.body.style.cursor = "none";

    const onMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        gsap.set(cursorRef.current, { x: e.clientX, y: e.clientY });
      }
      if (ringRef.current) {
        gsap.to(ringRef.current, {
          x: e.clientX - 16,
          y: e.clientY - 16,
          duration: 0.14,
          ease: "power2.out",
        });
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        "a, button, [role='button'], .cursor-pointer"
      );
      if (!ringRef.current) return;

      if (target) {
        gsap.to(ringRef.current, {
          scale: 1.45,
          backgroundColor: "rgba(46, 217, 160, 0.18)",
          borderColor: "rgba(46, 217, 160, 0)",
          duration: 0.25,
        });
      } else {
        gsap.to(ringRef.current, {
          scale: 1,
          backgroundColor: "transparent",
          borderColor: "rgba(255, 255, 255, 0.45)",
          duration: 0.25,
        });
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.body.style.cursor = "auto";
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="hidden [@media(pointer:fine)]:block [@media(prefers-reduced-motion:reduce)]:!hidden fixed top-0 left-0 w-1.5 h-1.5 bg-[#2ED9A0] rounded-full pointer-events-none z-[100] -translate-x-1/2 -translate-y-1/2"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="hidden [@media(pointer:fine)]:block [@media(prefers-reduced-motion:reduce)]:!hidden fixed top-0 left-0 w-8 h-8 border border-white/45 rounded-full pointer-events-none z-[99] box-border"
      />
    </>
  );
}
