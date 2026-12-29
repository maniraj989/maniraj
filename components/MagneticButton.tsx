"use client";

import { useEffect, useRef } from "react";

interface MagneticWrapperProps {
  children: React.ReactNode;
  maxOffset?: number;
  className?: string;
}

export default function MagneticWrapper({
  children,
  maxOffset = 3,
  className = "inline-flex",
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReducedMotion || !isFinePointer) return;

    const el = ref.current;
    if (!el) return;

    let rafId: number | null = null;
    let tx = 0;
    let ty = 0;

    const applyTransform = () => {
      rafId = null;
      el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      tx = Math.max(-1, Math.min(1, relX)) * maxOffset;
      ty = Math.max(-1, Math.min(1, relY)) * maxOffset;

      if (rafId === null) {
        rafId = requestAnimationFrame(applyTransform);
      }
    };

    const handleMouseLeave = () => {
      tx = 0;
      ty = 0;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      el.style.transform = "translate3d(0, 0, 0)";
    };

    el.addEventListener("mousemove", handleMouseMove, { passive: true });
    el.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [maxOffset]);

  return (
    <div
      ref={ref}
      className={`${className} transition-transform duration-200 ease-out will-change-transform`}
    >
      {children}
    </div>
  );
}

