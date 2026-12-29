"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowUpRight,
  Eye,
  Layers,
  LayoutGrid,
  X,
} from "lucide-react";
import { Project, projectsData } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import SectionReveal from "./SectionReveal";

const BASE_ROTATION_SPEED = (2 * Math.PI) / 34; // ~1 full revolution every 34s
const MAX_RELEASE_VELOCITY = 4.2;
const DAMPING_PER_FRAME = 0.94;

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

function normalizeAngle(angle: number): number {
  let a = angle % (2 * Math.PI);
  if (a > Math.PI) a -= 2 * Math.PI;
  if (a < -Math.PI) a += 2 * Math.PI;
  return a;
}

export default function ProjectsSlider() {
  const count = projectsData.length;
  const angleStep = (2 * Math.PI) / count;

  const [viewMode, setViewMode] = useState<"gallery" | "grid">("gallery");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const rotationRef = useRef(0);
  const velocityRef = useRef(0);
  const autoSpeedRef = useRef(BASE_ROTATION_SPEED);
  const targetRotationRef = useRef<number | null>(null);
  const activeIndexRef = useRef(0);

  const radiusRef = useRef(360);
  const viewportModeRef = useRef<"mobile" | "tablet" | "desktop">("desktop");

  const isPausedRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isInViewRef = useRef(true);
  const isTabVisibleRef = useRef(true);
  const isPreviewOpenRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const pointerDownRef = useRef(false);
  const dragMovedRef = useRef(false);
  const startXRef = useRef(0);
  const lastXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    isPreviewOpenRef.current = previewProject !== null;
    if (!previewProject) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewProject(null);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [previewProject]);

  // Apply 3D circular transforms directly to 6 card DOM nodes
  const updateCardsLayout = useCallback(() => {
    const rotation = rotationRef.current;
    const radius = radiusRef.current;
    const mode = viewportModeRef.current;

    const maxTiltDeg = mode === "desktop" ? 28 : mode === "tablet" ? 20 : 12;
    const minScale = mode === "mobile" ? 0.68 : 0.58;

    let closestIdx = 0;
    let maxCos = -Infinity;

    for (let i = 0; i < count; i++) {
      const cardEl = cardRefs.current[i];
      const theta = rotation + i * angleStep;
      const cosVal = Math.cos(theta);
      const sinVal = Math.sin(theta);

      if (cosVal > maxCos) {
        maxCos = cosVal;
        closestIdx = i;
      }

      if (!cardEl) continue;

      const x = sinVal * radius;
      const z = cosVal * radius;
      const depth = (cosVal + 1) / 2; // 0 (rear) -> 1 (front)

      const scale = minScale + (1 - minScale) * depth;
      const opacity = 0.24 + 0.76 * Math.pow(depth, 1.4);
      const rotateY = mode === "mobile" ? 0 : -sinVal * maxTiltDeg;
      const zIndex = Math.round(depth * 100);

      cardEl.style.transform = `translate3d(${x.toFixed(2)}px, 0px, ${z.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      cardEl.style.opacity = opacity.toFixed(3);
      cardEl.style.zIndex = String(zIndex);
    }

    if (closestIdx !== activeIndexRef.current) {
      activeIndexRef.current = closestIdx;
      setActiveIndex(closestIdx);
    }
  }, [angleStep, count]);

  // Responsive radius & perspective tuned for 6 projects
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateGeometry = (width: number) => {
      if (width < 640) {
        viewportModeRef.current = "mobile";
        radiusRef.current = Math.min(180, width * 0.43);
        stage.style.perspective = "950px";
      } else if (width < 1024) {
        viewportModeRef.current = "tablet";
        radiusRef.current = Math.min(295, width * 0.33);
        stage.style.perspective = "1200px";
      } else {
        viewportModeRef.current = "desktop";
        radiusRef.current = Math.min(410, width * 0.33);
        stage.style.perspective = "1450px";
      }
      updateCardsLayout();
    };

    updateGeometry(stage.clientWidth);

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          updateGeometry(entry.contentRect.width);
        }
      });
      ro.observe(stage);
      return () => ro.disconnect();
    }
  }, [updateCardsLayout, viewMode]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    setPrefersReducedMotion(mq.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      setPrefersReducedMotion(e.matches);
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    let observer: IntersectionObserver | null = null;

    if (el && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          isInViewRef.current = entry.isIntersecting;
          setIsInView(entry.isIntersecting);
        },
        { threshold: 0.05 }
      );
      observer.observe(el);
    } else {
      setIsInView(true);
    }

    const handleVisibility = () => {
      isTabVisibleRef.current = document.visibilityState === "visible";
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (observer) observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // Continuous requestAnimationFrame loop (only active when section is in view)
  useEffect(() => {
    if (viewMode !== "gallery") return;

    updateCardsLayout();
    if (!isInView) return;

    let rafId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const canRun = isInViewRef.current && isTabVisibleRef.current && !isPreviewOpenRef.current;

      if (canRun && !pointerDownRef.current) {
        if (targetRotationRef.current !== null) {
          const diff = targetRotationRef.current - rotationRef.current;
          if (Math.abs(diff) < 0.002 || reducedMotionRef.current) {
            rotationRef.current = targetRotationRef.current;
            targetRotationRef.current = null;
          } else {
            rotationRef.current += diff * (1 - Math.exp(-7 * dt));
          }
          updateCardsLayout();
        } else if (Math.abs(velocityRef.current) > 0.003 && !reducedMotionRef.current) {
          rotationRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(DAMPING_PER_FRAME, dt * 60);
          if (Math.abs(velocityRef.current) <= 0.003) {
            velocityRef.current = 0;
          }
          updateCardsLayout();
        } else if (!reducedMotionRef.current) {
          const shouldRotate =
            !isPausedRef.current && !isHoveredRef.current && !isFocusedRef.current;
          const targetAutoSpeed = shouldRotate ? BASE_ROTATION_SPEED : 0;
          autoSpeedRef.current +=
            (targetAutoSpeed - autoSpeedRef.current) * (1 - Math.exp(-4.5 * dt));

          if (Math.abs(autoSpeedRef.current) > 0.0001) {
            rotationRef.current += autoSpeedRef.current * dt;
            updateCardsLayout();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [viewMode, isInView, updateCardsLayout]);

  const rotateToProject = useCallback(
    (index: number) => {
      velocityRef.current = 0;
      const current = rotationRef.current;
      const desiredMod = -index * angleStep;
      const delta = normalizeAngle(desiredMod - current);
      if (reducedMotionRef.current) {
        rotationRef.current = current + delta;
        updateCardsLayout();
      } else {
        targetRotationRef.current = current + delta;
      }
    },
    [angleStep, updateCardsLayout]
  );

  const goNext = useCallback(() => {
    const nextIdx = (activeIndexRef.current + 1) % count;
    rotateToProject(nextIdx);
  }, [count, rotateToProject]);

  const goPrev = useCallback(() => {
    const prevIdx = (activeIndexRef.current - 1 + count) % count;
    rotateToProject(prevIdx);
  }, [count, rotateToProject]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;

    pointerDownRef.current = true;
    dragMovedRef.current = false;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    targetRotationRef.current = null;
    velocityRef.current = 0;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current) return;

    const now = performance.now();
    const dx = e.clientX - lastXRef.current;
    const dt = Math.max(0.004, (now - lastPointerTimeRef.current) / 1000);

    if (Math.abs(e.clientX - startXRef.current) > 6 && !dragMovedRef.current) {
      dragMovedRef.current = true;
      setIsDragging(true);
    }

    const sensitivity = Math.max(190, radiusRef.current * 1.15);
    const deltaTheta = dx / sensitivity;
    rotationRef.current += deltaTheta;

    const instantVelocity = deltaTheta / dt;
    velocityRef.current = velocityRef.current * 0.55 + instantVelocity * 0.45;

    lastXRef.current = e.clientX;
    lastPointerTimeRef.current = now;
    updateCardsLayout();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current) return;
    pointerDownRef.current = false;
    setIsDragging(false);

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }

    velocityRef.current = Math.max(
      -MAX_RELEASE_VELOCITY,
      Math.min(MAX_RELEASE_VELOCITY, velocityRef.current)
    );

    if (!dragMovedRef.current) {
      velocityRef.current = 0;
    }

    setTimeout(() => {
      dragMovedRef.current = false;
    }, 40);
  };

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
      isFocusedRef.current = false;
    }
  };

  const activeProject = projectsData[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="work"
      className="cv-auto py-14 sm:py-16 md:py-24 bg-theme-alt border-b border-theme-border overflow-x-clip"
    >
      <SectionReveal className="max-w-editorial mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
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

          {/* Discreet Gallery / Grid View Toggle & Wheel Controls */}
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
                className={`inline-flex items-center gap-1.5 px-3 h-8 rounded text-xs font-medium transition-colors duration-150 ${viewMode === "gallery"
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
                className={`inline-flex items-center gap-1.5 px-3 h-8 rounded text-xs font-medium transition-colors duration-150 ${viewMode === "grid"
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
                    aria-label={isPaused ? "Resume auto-rotation" : "Pause auto-rotation"}
                    aria-pressed={isPaused}
                    title={isPaused ? "Resume rotation" : "Pause rotation"}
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
            {/* Continuous 3D Circular Stage */}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured Projects 3D Circular Gallery"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onMouseEnter={() => {
                isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                isHoveredRef.current = false;
              }}
              onFocus={() => {
                isFocusedRef.current = true;
              }}
              onBlur={handleBlur}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`relative select-none touch-pan-y focus:outline-none ${isDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
            >
              <div
                ref={stageRef}
                style={{ transformStyle: "preserve-3d", perspective: "1450px" }}
                className="relative mx-auto h-[200px] sm:h-[290px] md:h-[340px] lg:h-[390px] w-full flex items-center justify-center"
              >
                {projectsData.map((project, idx) => {
                  const isCenter = idx === activeIndex;
                  return (
                    <div
                      key={project.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      onClick={() => {
                        if (dragMovedRef.current) return;
                        rotateToProject(idx);
                      }}
                      className={`absolute w-[76%] sm:w-[58%] md:w-[46%] lg:w-[42%] max-w-[510px] aspect-[16/10] rounded-xl overflow-hidden border bg-theme-surface shadow-md transition-[border-color] duration-200 will-change-transform ${isCenter
                          ? "border-theme-borderStrong"
                          : "border-theme-border hover:border-theme-borderStrong"
                        }`}
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} application screenshot`}
                        fill
                        sizes="(max-width: 767px) 80vw, (max-width: 1023px) 52vw, 540px"
                        className="object-cover object-top pointer-events-none"
                        draggable={false}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Foreground Project Details */}
            <div className="mt-8 pt-7 border-t border-theme-border">
              <div
                key={activeProject.id}
                className="tab-fade-slide grid grid-cols-1 lg:grid-cols-12 gap-6 items-start min-h-[116px]"
              >
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="text-xs font-mono text-[var(--accent-color)]">
                      0{activeIndex + 1} / 0{count}
                    </span>
                    <span className="text-xs font-mono text-theme-muted">
                      {activeProject.category}
                    </span>
                  </div>

                  <h3 className="font-sans font-semibold text-2xl sm:text-[26px] text-theme-text tracking-tight mb-2">
                    {activeProject.title}
                  </h3>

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
                    {activeProject.liveUrl ? (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link link-underline inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-theme-text hover:text-[var(--accent-color)] transition-colors duration-150"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPreviewProject(activeProject)}
                        className="link-underline inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-theme-text hover:text-[var(--accent-color)] transition-colors duration-150"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View preview</span>
                      </button>
                    )}

                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-theme-secondary hover:text-theme-text transition-colors duration-150"
                      >
                        <GitHubIcon className="w-4 h-4" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Slide Dots & Drag Hint */}
              <div className="mt-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-0.5" role="tablist" aria-label="Select project">
                  {projectsData.map((project, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Rotate to ${project.title}`}
                        onClick={() => rotateToProject(idx)}
                        className="inline-flex items-center justify-center min-w-[24px] min-h-[24px] px-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
                      >
                        <span
                          className={`block h-1.5 rounded-sm transition-all duration-300 ${isActive
                              ? "w-8 bg-[var(--accent-color)]"
                              : "w-3 bg-theme-borderStrong/60 hover:bg-theme-borderStrong"
                            }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <span className="text-xs font-mono text-theme-muted">
                  Drag to explore
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* Grid Mode: 3 per row on desktop */
          <div className="tab-fade-slide grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onPreview={(proj) => setPreviewProject(proj)}
              />
            ))}
          </div>
        )}
      </SectionReveal>

      {/* Accessible Image Preview Dialog (for projects without a public live URL) */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewProject.title} preview`}
          onClick={() => setPreviewProject(null)}
          className="fixed inset-0 z-[70] bg-black/75 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-xl bg-theme-surface border border-theme-border shadow-xl overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-theme-border flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent-color)]">
                  {previewProject.category}
                </p>
                <h3 className="font-sans font-semibold text-base sm:text-lg text-theme-text">
                  {previewProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-theme-border bg-theme-elevated text-theme-secondary hover:text-theme-text hover:border-theme-borderStrong transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-theme-elevated">
              <Image
                src={previewProject.image}
                alt={`${previewProject.title} full UI screenshot`}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>

            <div className="px-5 py-3.5 border-t border-theme-border text-xs sm:text-sm text-theme-secondary">
              {previewProject.description}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
