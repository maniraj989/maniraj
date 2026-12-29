"use client";

import { useEffect, useRef, useState } from "react";

export default function CodeVisual() {
  const [activeTab, setActiveTab] = useState<"dev" | "arch">("dev");
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReducedMotion || !isFinePointer) return;

    const card = cardRef.current;
    if (!card) return;

    let rafId: number | null = null;
    let rotX = 0;
    let rotY = 0;

    const applyTilt = () => {
      rafId = null;
      const shadowX = (-rotY * 1.5).toFixed(1);
      const shadowY = (8 + rotX * 1.5).toFixed(1);
      card.style.transform = `perspective(1350px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      card.style.boxShadow = `${shadowX}px ${shadowY}px 24px -10px rgba(0, 0, 0, 0.16)`;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      rotY = x * 12; // max ±6deg
      rotX = -y * 8; // max ±4deg
      if (rafId === null) {
        rafId = requestAnimationFrame(applyTilt);
      }
    };

    const handleMouseLeave = () => {
      rotX = 0;
      rotY = 0;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      card.style.transform = "perspective(1350px) rotateX(0deg) rotateY(0deg)";
      card.style.boxShadow = "";
    };

    card.addEventListener("mousemove", handleMouseMove, { passive: true });
    card.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="w-full max-w-[540px] mx-auto lg:mx-0 lg:ml-auto">
      <div
        ref={cardRef}
        className="rounded-lg overflow-hidden bg-theme-surface border border-theme-border hover:border-theme-borderStrong shadow-sm hover:shadow-md transition-[border-color,box-shadow,transform] duration-200 ease-out will-change-transform"
      >
        {/* Window Chrome */}
        <div className="grid grid-cols-[auto_1fr] sm:grid-cols-3 items-center gap-3 px-3.5 sm:px-4 py-2.5 bg-theme-elevated border-b border-theme-border">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/85" />
          </div>

          <div className="justify-self-end sm:justify-self-center px-2.5 sm:px-3 py-0.5 rounded bg-theme-surface border border-theme-border text-[10px] sm:text-[11px] font-mono text-theme-text truncate max-w-full">
            manirajsharma.com.np
          </div>

          <div className="hidden sm:block" />
        </div>

        {/* File Tabs with Smooth Active Underline */}
        <div
          role="tablist"
          aria-label="Developer profile files"
          className="relative flex items-center border-b border-theme-border bg-theme-surface text-xs font-mono"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "dev"}
            onClick={() => setActiveTab("dev")}
            className={`relative px-4 py-2.5 border-r border-theme-border transition-colors duration-200 ${
              activeTab === "dev"
                ? "bg-theme-elevated text-theme-text font-medium"
                : "text-theme-secondary hover:text-theme-text"
            }`}
          >
            <span>developer.ts</span>
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--accent-color)] transition-transform duration-200 ease-out origin-left ${
                activeTab === "dev" ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "arch"}
            onClick={() => setActiveTab("arch")}
            className={`relative px-4 py-2.5 border-r border-theme-border transition-colors duration-200 ${
              activeTab === "arch"
                ? "bg-theme-elevated text-theme-text font-medium"
                : "text-theme-secondary hover:text-theme-text"
            }`}
          >
            <span>architecture.json</span>
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--accent-color)] transition-transform duration-200 ease-out origin-left ${
                activeTab === "arch" ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </button>
        </div>

        {/* Code Content with Smooth Tab Transition */}
        <div
          key={activeTab}
          role="tabpanel"
          className="tab-fade-slide p-3.5 sm:p-5 font-mono text-[11px] sm:text-xs leading-relaxed text-theme-text select-text overflow-x-auto no-scrollbar"
        >
          {activeTab === "dev" ? (
            <div className="space-y-1.5 min-w-[400px]">
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">1</span>
                <span>
                  <span className="text-[var(--accent-color)]">interface</span>{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">SoftwareDeveloper</span> &#123;
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">2</span>
                <span className="pl-4">
                  name: <span className="text-amber-600 dark:text-amber-400">&quot;Maniraj Sharma&quot;</span>;
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">3</span>
                <span className="pl-4">
                  location: <span className="text-amber-600 dark:text-amber-400">&quot;India&quot;</span>;
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">4</span>
                <span className="pl-4">
                  focus: <span className="text-amber-600 dark:text-amber-400">&quot;Full-stack applications &amp; business systems&quot;</span>;
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">5</span>
                <span className="pl-4">
                  frontend: [<span className="text-emerald-600 dark:text-emerald-400">&quot;React&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;TypeScript&quot;</span>];
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">6</span>
                <span className="pl-4">
                  backend: [<span className="text-emerald-600 dark:text-emerald-400">&quot;Node.js&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;Express&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;Java&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;Spring Boot&quot;</span>];
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">7</span>
                <span className="pl-4">
                  databases: [<span className="text-emerald-600 dark:text-emerald-400">&quot;PostgreSQL&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;Supabase&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;MongoDB&quot;</span>];
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">8</span>
                <span className="pl-4">
                  available: <span className="text-[var(--accent-color)] font-semibold">true</span>;
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">9</span>
                <span>&#125;</span>
              </div>
              <div className="flex gap-4 pt-1">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">10</span>
                <span>
                  <span className="text-[var(--accent-color)]">export default</span>{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">ManirajSharma</span>;
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-1.5 min-w-[400px]">
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">1</span>
                <span>&#123;</span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">2</span>
                <span className="pl-4">
                  <span className="text-[var(--accent-color)]">&quot;frontend&quot;</span>: [
                  <span className="text-amber-600 dark:text-amber-400">&quot;React&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;TypeScript&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Tailwind CSS&quot;</span>],
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">3</span>
                <span className="pl-4">
                  <span className="text-[var(--accent-color)]">&quot;backend&quot;</span>: [
                  <span className="text-amber-600 dark:text-amber-400">&quot;Node.js&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Express.js&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Java&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Spring Boot&quot;</span>],
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">4</span>
                <span className="pl-4">
                  <span className="text-[var(--accent-color)]">&quot;databases&quot;</span>: [
                  <span className="text-amber-600 dark:text-amber-400">&quot;PostgreSQL&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Supabase&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;MongoDB&quot;</span>],
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">5</span>
                <span className="pl-4">
                  <span className="text-[var(--accent-color)]">&quot;tooling&quot;</span>: [
                  <span className="text-amber-600 dark:text-amber-400">&quot;Git&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;GitHub&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Docker&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Vercel&quot;</span>]
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">6</span>
                <span>&#125;</span>
              </div>
            </div>
          )}
        </div>

        {/* Minimal Status Bar */}
        <div className="px-4 py-2 bg-theme-elevated border-t border-theme-border flex items-center justify-between text-[11px] font-mono text-theme-secondary gap-2">
          <div className="flex items-center gap-3 shrink-0">
            <span>UTF-8</span>
            <span>{activeTab === "dev" ? "TypeScript" : "JSON"}</span>
          </div>
          <span className="text-theme-text truncate">Ready for production</span>
        </div>
      </div>
    </div>
  );
}
