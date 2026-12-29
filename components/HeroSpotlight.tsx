"use client";

import { useEffect, useRef } from "react";

export default function HeroSpotlight() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReducedMotion || !isFinePointer) return;

    const spot = spotRef.current;
    const section = spot?.parentElement;
    if (!spot || !section) return;

    let rafId: number | null = null;
    let targetX = 0;
    let targetY = 0;

    const update = () => {
      rafId = null;
      spot.style.setProperty("--spot-x", `${targetX}px`);
      spot.style.setProperty("--spot-y", `${targetY}px`);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      spot.style.opacity = "1";
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    const handleMouseLeave = () => {
      spot.style.opacity = "0";
    };

    section.addEventListener("mousemove", handleMouseMove, { passive: true });
    section.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Subtle Engineering Dot Matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-theme-text opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse 80% 75% at 50% 45%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 75% at 50% 45%, black 35%, transparent 100%)",
        }}
      />

      {/* Pointer-Following Accent Spotlight (4% opacity) */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(640px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(var(--accent-rgb), 0.04), transparent 70%)",
        }}
      />
    </>
  );
}
