"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import SectionReveal from "./SectionReveal";

const CLONE_COUNT = 3;
const AUTOPLAY_INTERVAL_MS = 5000;

export default function ProjectsSlider() {
  const count = projectsData.length;
  const extendedProjects = [
    ...projectsData.slice(-CLONE_COUNT),
    ...projectsData,
    ...projectsData.slice(0, CLONE_COUNT),
  ];

  const [trackIndex, setTrackIndex] = useState(CLONE_COUNT);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const goNext = useCallback(() => {
    if (prefersReducedMotion) {
      setIsTransitioning(false);
      setTrackIndex((prev) => {
        const next = prev + 1;
        return next >= CLONE_COUNT + count ? CLONE_COUNT : next;
      });
      return;
    }

    setIsTransitioning(true);
    setTrackIndex((prev) => (prev >= CLONE_COUNT + count ? CLONE_COUNT + 1 : prev + 1));
  }, [count, prefersReducedMotion]);

  const goPrev = useCallback(() => {
    if (prefersReducedMotion) {
      setIsTransitioning(false);
      setTrackIndex((prev) => {
        const next = prev - 1;
        return next < CLONE_COUNT ? CLONE_COUNT + count - 1 : next;
      });
      return;
    }

    setIsTransitioning(true);
    setTrackIndex((prev) => (prev < CLONE_COUNT ? CLONE_COUNT + count - 2 : prev - 1));
  }, [count, prefersReducedMotion]);

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current || e.propertyName !== "transform") return;

    if (trackIndex >= CLONE_COUNT + count) {
      setIsTransitioning(false);
      setTrackIndex(trackIndex - count);
    } else if (trackIndex < CLONE_COUNT) {
      setIsTransitioning(false);
      setTrackIndex(trackIndex + count);
    }
  };

  useEffect(() => {
    if (isPaused || isHovered || isFocused || prefersReducedMotion) return;

    const timer = setInterval(() => {
      goNext();
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isPaused, isHovered, isFocused, prefersReducedMotion, goNext]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsFocused(false);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const delta = touchStartX.current - touchEndX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) {
        goNext();
      } else {
        goPrev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const activeDotIndex = ((trackIndex - CLONE_COUNT) % count + count) % count;

  return (
    <section id="work" className="py-20 md:py-28 bg-theme-alt border-b border-theme-border">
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

          {/* Carousel Controls & GitHub Link */}
          <div className="flex items-center gap-2 sm:gap-2.5">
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
                aria-label={isPaused ? "Play project carousel" : "Pause project carousel"}
                aria-pressed={isPaused}
                title={isPaused ? "Play autoplay" : "Pause autoplay"}
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            )}

            <a
              href="https://github.com/maniraj989"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline hidden md:inline-flex items-center gap-1.5 ml-2 min-h-[36px] text-sm font-medium text-theme-secondary hover:text-theme-text transition-colors duration-150"
            >
              <span>All on GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Carousel Viewport */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured Projects"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="overflow-hidden py-1 -my-1 focus:outline-none [--visible-cards:1] md:[--visible-cards:2] lg:[--visible-cards:3]"
        >
          <div
            ref={trackRef}
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translateX(calc(-${trackIndex} * (100% + 24px) / var(--visible-cards)))`,
            }}
            className={`flex w-full gap-6 ${
              isTransitioning && !prefersReducedMotion
                ? "transition-transform duration-500 ease-out"
                : "transition-none"
            }`}
          >
            {extendedProjects.map((project, idx) => (
              <div
                key={`${project.id}-${idx}`}
                className="shrink-0"
                style={{
                  flex: "0 0 calc((100% - (var(--visible-cards) - 1) * 24px) / var(--visible-cards))",
                }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>

        {/* Position Indicators */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Select project slide">
            {projectsData.map((project, idx) => {
              const isActive = activeDotIndex === idx;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${project.title}`}
                  onClick={() => {
                    setIsTransitioning(!prefersReducedMotion);
                    setTrackIndex(CLONE_COUNT + idx);
                  }}
                  className={`h-1.5 rounded-sm transition-all duration-300 ${
                    isActive
                      ? "w-8 bg-[var(--accent-color)]"
                      : "w-3 bg-theme-borderStrong/60 hover:bg-theme-borderStrong"
                  }`}
                />
              );
            })}
          </div>

          <span className="text-xs font-mono text-theme-secondary">
            {activeDotIndex + 1} / {count}
          </span>
        </div>
      </SectionReveal>
    </section>
  );
}
