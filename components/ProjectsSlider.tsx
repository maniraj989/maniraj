"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowUpRight,
  Layers,
  LayoutGrid,
} from "lucide-react";
import { projectsData } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import SectionReveal from "./SectionReveal";

const AUTOPLAY_INTERVAL_MS = 5000;

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = (index - activeIndex) % total;
  if (diff < 0) diff += total;
  if (diff > total / 2) diff -= total;
  return diff;
}

type ViewportSize = "mobile" | "tablet" | "desktop";

export default function ProjectsSlider() {
  const count = projectsData.length;

  const [viewMode, setViewMode] = useState<"gallery" | "grid">("gallery");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [viewport, setViewport] = useState<ViewportSize>("desktop");

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  // Detect reduced motion & responsive breakpoint
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleMotionChange);

    const updateViewport = () => {
      const w = window.innerWidth;
      if (w < 768) setViewport("mobile");
      else if (w < 1024) setViewport("tablet");
      else setViewport("desktop");
    };
    updateViewport();
    window.addEventListener("resize", updateViewport, { passive: true });

    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  // Pause autoplay when section is offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Subtle mouse-responsive perspective on 3D stage (desktop only)
  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReducedMotion || !isFinePointer || viewport !== "desktop" || viewMode !== "gallery") {
      return;
    }

    const stage = stageRef.current;
    if (!stage) return;

    let rafId: number | null = null;
    let rotX = 0;
    let rotY = 0;

    const applyPerspective = () => {
      rafId = null;
      stage.style.transform = `perspective(1400px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      rotY = x * 3; // subtle ±1.5deg
      rotX = -y * 2; // subtle ±1deg
      if (rafId === null) {
        rafId = requestAnimationFrame(applyPerspective);
      }
    };

    const handleMouseLeave = () => {
      rotX = 0;
      rotY = 0;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      stage.style.transform = "perspective(1400px) rotateX(0deg) rotateY(0deg)";
    };

    stage.addEventListener("mousemove", handleMouseMove, { passive: true });
    stage.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      stage.removeEventListener("mousemove", handleMouseMove);
      stage.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, viewport, viewMode]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  // Autoplay every 5 seconds in Gallery mode when active
  useEffect(() => {
    if (
      viewMode !== "gallery" ||
      isPaused ||
      isHovered ||
      isFocused ||
      !isInView ||
      prefersReducedMotion
    ) {
      return;
    }

    const timer = setInterval(() => {
      goNext();
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [viewMode, isPaused, isHovered, isFocused, isInView, prefersReducedMotion, goNext]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsFocused(false);
    }
  };

  // Mouse drag & touch swipe handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragStartX.current = e.clientX;
    isDraggingRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    if (Math.abs(e.clientX - dragStartX.current) > 10) {
      isDraggingRef.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = dragStartX.current - e.clientX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) goNext();
      else goPrev();
    }
    dragStartX.current = null;
    setTimeout(() => {
      isDraggingRef.current = false;
    }, 50);
  };

  const getCardStyle = (offset: number): React.CSSProperties => {
    if (viewport === "mobile") {
      if (offset === 0) {
        return {
          transform: "translate3d(0, 0, 0) scale(1)",
          opacity: 1,
          zIndex: 30,
        };
      }
      if (offset === -1 || offset === 1) {
        return {
          transform: `translate3d(${offset * 86}%, 0, 0) scale(0.88)`,
          opacity: 0.35,
          zIndex: 20,
        };
      }
      return {
        transform: "translate3d(0, 0, 0) scale(0.75)",
        opacity: 0,
        zIndex: 10,
        pointerEvents: "none",
      };
    }

    if (viewport === "tablet") {
      if (offset === 0) {
        return {
          transform: "translate3d(0, 0, 0) rotateY(0deg) scale(1)",
          opacity: 1,
          zIndex: 30,
        };
      }
      if (offset === -1 || offset === 1) {
        return {
          transform: `translate3d(${offset * 46}%, 0, -90px) rotateY(${-offset * 14}deg) scale(0.84)`,
          opacity: 0.62,
          zIndex: 20,
        };
      }
      return {
        transform: "translate3d(0, 0, -180px) rotateY(0deg) scale(0.7)",
        opacity: 0,
        zIndex: 10,
        pointerEvents: "none",
      };
    }

    // Desktop full 3D coverflow
    if (offset === 0) {
      return {
        transform: "translate3d(0, 0, 0) rotateY(0deg) scale(1)",
        opacity: 1,
        zIndex: 30,
      };
    }
    if (offset === -1 || offset === 1) {
      return {
        transform: `translate3d(${offset * 56}%, 0, -140px) rotateY(${-offset * 22}deg) scale(0.82)`,
        opacity: 0.68,
        zIndex: 20,
      };
    }
    return {
      transform: "translate3d(0, 0, -280px) rotateY(0deg) scale(0.66)",
      opacity: 0,
      zIndex: 10,
      pointerEvents: "none",
    };
  };

  const activeProject = projectsData[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="work"
      className="py-20 md:py-28 bg-theme-alt border-b border-theme-border overflow-x-clip"
    >
      <SectionReveal className="max-w-editorial mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-theme-border">
          <div>
            <p className="text-xs font-mono font-medium tracking-[0.18em] uppercase text-[var(--accent-color)] mb-2">
              Selected Work
            </p>
            <h2 className="font-editorial-serif text-[clamp(2.5rem,4.5vw,3.75rem)] font-normal tracking-tight text-theme-text leading-[1.05]">
              Featured Projects
            </h2>
          </div>

          {/* Discreet Gallery / Grid View Toggle & Carousel Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Project view mode"
              className="inline-flex items-center p-1 rounded-md bg-theme-surface border border-theme-border"
            >
              <button
                type="button"
                onClick={() => setViewMode("gallery")}
                aria-pressed={viewMode === "gallery"}
                className={`inline-flex items-center gap-1.5 px-3 h-8 rounded text-xs font-medium transition-colors duration-150 ${
                  viewMode === "gallery"
                    ? "bg-theme-elevated text-theme-text shadow-xs"
                    : "text-theme-secondary hover:text-theme-text"
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Gallery</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                className={`inline-flex items-center gap-1.5 px-3 h-8 rounded text-xs font-medium transition-colors duration-150 ${
                  viewMode === "grid"
                    ? "bg-theme-elevated text-theme-text shadow-xs"
                    : "text-theme-secondary hover:text-theme-text"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
            </div>

            {viewMode === "gallery" && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-theme-border bg-theme-surface text-theme-text shadow-xs hover:border-theme-borderStrong hover:bg-theme-elevated transition-all duration-150"
                  aria-label="Previous project"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-theme-border bg-theme-surface text-theme-text shadow-xs hover:border-theme-borderStrong hover:bg-theme-elevated transition-all duration-150"
                  aria-label="Next project"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                {!prefersReducedMotion && (
                  <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-theme-border bg-theme-surface text-theme-secondary shadow-xs hover:text-theme-text hover:border-theme-borderStrong hover:bg-theme-elevated transition-all duration-150"
                    aria-label={isPaused ? "Play project gallery" : "Pause project gallery"}
                    aria-pressed={isPaused}
                    title={isPaused ? "Play autoplay" : "Pause autoplay"}
                  >
                    {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {viewMode === "gallery" ? (
          <div className="tab-fade-slide">
            {/* 3D Perspective Coverflow Stage */}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured Projects 3D Gallery"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onFocus={() => setIsFocused(true)}
              onBlur={handleBlur}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative select-none touch-pan-y focus:outline-none"
            >
              <div
                ref={stageRef}
                style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
                className="relative mx-auto h-[230px] sm:h-[340px] md:h-[380px] lg:h-[440px] w-full flex items-center justify-center transition-transform duration-200 ease-out"
              >
                {projectsData.map((project, idx) => {
                  const offset = getCircularOffset(idx, activeIndex, count);
                  const isCenter = offset === 0;
                  const isBack = Math.abs(offset) === 2;
                  const cardStyle = getCardStyle(offset);

                  return (
                    <div
                      key={project.id}
                      aria-hidden={!isCenter}
                      onClick={() => {
                        if (isDraggingRef.current) return;
                        if (!isCenter && !isBack) {
                          setActiveIndex(idx);
                        }
                      }}
                      style={{
                        ...cardStyle,
                        transitionDuration: prefersReducedMotion ? "0ms" : "600ms",
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className={`absolute w-[84%] sm:w-[76%] md:w-[62%] lg:w-[58%] max-w-[700px] aspect-[16/10] rounded-xl overflow-hidden border bg-theme-surface transition-[transform,opacity,border-color] will-change-transform ${
                        isCenter
                          ? "border-theme-borderStrong shadow-lg"
                          : "border-theme-border shadow-sm cursor-pointer hover:opacity-85"
                      }`}
                    >
                      {isCenter ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={0}
                          onClick={(e) => {
                            if (isDraggingRef.current) e.preventDefault();
                          }}
                          className="group block relative w-full h-full focus:outline-none"
                          aria-label={`Open ${project.title} live demo`}
                        >
                          <Image
                            src={project.image}
                            alt={`${project.title} application screenshot`}
                            fill
                            priority={idx === 0}
                            sizes="(max-width: 767px) 90vw, (max-width: 1023px) 65vw, 700px"
                            className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                            draggable={false}
                          />
                        </a>
                      ) : (
                        <div className="relative w-full h-full">
                          <Image
                            src={project.image}
                            alt={`${project.title} application screenshot`}
                            fill
                            sizes="(max-width: 767px) 80vw, 520px"
                            className="object-cover object-top"
                            draggable={false}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Project Details Below Carousel */}
            <div className="mt-8 pt-7 border-t border-theme-border">
              <div
                key={activeProject.id}
                className="tab-fade-slide grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono text-[var(--accent-color)]">
                      0{activeIndex + 1} / 0{count}
                    </span>
                    <h3 className="font-sans font-semibold text-2xl sm:text-[26px] text-theme-text tracking-tight">
                      {activeProject.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-theme-secondary leading-relaxed max-w-2xl">
                    {activeProject.description}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col lg:items-end justify-between gap-4">
                  <div className="flex flex-wrap lg:justify-end gap-1.5">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-mono text-theme-secondary bg-theme-surface rounded border border-theme-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6">
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link link-underline inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-theme-text hover:text-[var(--accent-color)] transition-colors duration-150"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>

                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-theme-secondary hover:text-theme-text transition-colors duration-150"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Slide Dots */}
              <div className="mt-6 flex items-center gap-2" role="tablist" aria-label="Select project">
                {projectsData.map((project, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Select ${project.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-1.5 rounded-sm transition-all duration-300 ${
                        isActive
                          ? "w-8 bg-[var(--accent-color)]"
                          : "w-3 bg-theme-borderStrong/60 hover:bg-theme-borderStrong"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Grid Mode */
          <div className="tab-fade-slide grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </SectionReveal>
    </section>
  );
}
