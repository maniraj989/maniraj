"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Pause, Play } from "lucide-react";
import { toolsData, TechItem } from "@/data/skills";
import { SkillIcon } from "./SkillIcon";

const BASE_SPEED_Y = (2 * Math.PI) / 34; // ~34s per full revolution
const REST_TILT_X = 0.16;
const MAX_TILT_X = 0.55;
const MAX_RELEASE_VEL = 3.8;
const DAMPING_PER_FRAME = 0.94;

interface SpherePoint {
  x: number;
  y: number;
  z: number;
}

function buildFibonacciSphere(count: number): SpherePoint[] {
  const points: SpherePoint[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - ((2 * i + 1) / count);
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = i * goldenAngle;
    points.push({
      x: Math.cos(phi) * r,
      y,
      z: Math.sin(phi) * r,
    });
  }
  return points;
}

const SPHERE_POINTS = buildFibonacciSphere(toolsData.length);

export default function TechnologyOrbit() {
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<TechItem | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const rotYRef = useRef(0.35);
  const rotXRef = useRef(REST_TILT_X);
  const velYRef = useRef(0);
  const velXRef = useRef(0);
  const autoSpeedRef = useRef(BASE_SPEED_Y);

  const radiusXRef = useRef(200);
  const radiusYRef = useRef(155);

  const isPausedRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isInViewRef = useRef(true);
  const isTabVisibleRef = useRef(true);
  const reducedMotionRef = useRef(false);

  const pointerDownRef = useRef(false);
  const lastXRef = useRef(0);
  const lastYRef = useRef(0);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  const projectPoints = useCallback(() => {
    const rotY = rotYRef.current;
    const rotX = rotXRef.current;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    const rx = radiusXRef.current;
    const ry = radiusYRef.current;

    for (let i = 0; i < toolsData.length; i++) {
      const el = itemRefs.current[i];
      if (!el) continue;

      const p = SPHERE_POINTS[i];

      // Rotate around Y
      const x1 = p.x * cosY + p.z * sinY;
      const z1 = -p.x * sinY + p.z * cosY;
      const y1 = p.y;

      // Rotate around X
      const y2 = y1 * cosX - z1 * sinX;
      const z2 = y1 * sinX + z1 * cosX;
      const x2 = x1;

      const depth = (z2 + 1) / 2; // 0 (back) -> 1 (front)
      const screenX = x2 * rx;
      const screenY = y2 * ry;

      const scale = 0.78 + 0.28 * depth;
      const opacity = 0.5 + 0.5 * Math.pow(depth, 1.05);
      // Center "Development" sits at zIndex 40; rear labels pass behind, front labels pass in front
      const zIndex = 10 + Math.round(depth * 60);

      el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(zIndex);
    }
  }, []);

  // Responsive dimensions via ResizeObserver (enlarged orbit projection)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateBounds = (width: number, height: number) => {
      if (width < 480) {
        radiusXRef.current = Math.max(76, width * 0.3);
        radiusYRef.current = Math.max(82, height * 0.35);
      } else {
        radiusXRef.current = Math.max(115, Math.min(285, width * 0.42));
        radiusYRef.current = Math.max(105, Math.min(210, height * 0.41));
      }
      projectPoints();
    };

    updateBounds(stage.clientWidth, stage.clientHeight);

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          updateBounds(entry.contentRect.width, entry.contentRect.height);
        }
      });
      ro.observe(stage);
      return () => ro.disconnect();
    }
  }, [projectPoints]);

  // Reduced motion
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

  // Visibility & Intersection observers
  useEffect(() => {
    const el = containerRef.current;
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

  // Continuous requestAnimationFrame rotation & momentum loop (only active when in view)
  useEffect(() => {
    projectPoints();
    if (!isInView) return;

    let rafId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const canRun = isInViewRef.current && isTabVisibleRef.current;

      if (canRun && !pointerDownRef.current) {
        let changed = false;

        if ((Math.abs(velYRef.current) > 0.003 || Math.abs(velXRef.current) > 0.003) && !reducedMotionRef.current) {
          rotYRef.current += velYRef.current * dt;
          rotXRef.current = Math.max(
            -MAX_TILT_X,
            Math.min(MAX_TILT_X, rotXRef.current + velXRef.current * dt)
          );
          const damping = Math.pow(DAMPING_PER_FRAME, dt * 60);
          velYRef.current *= damping;
          velXRef.current *= damping;
          if (Math.abs(velYRef.current) <= 0.003) velYRef.current = 0;
          if (Math.abs(velXRef.current) <= 0.003) velXRef.current = 0;
          changed = true;
        } else if (!reducedMotionRef.current) {
          const shouldRotate =
            !isPausedRef.current && !isHoveredRef.current && !isFocusedRef.current;
          const targetAutoSpeed = shouldRotate ? BASE_SPEED_Y : 0;
          autoSpeedRef.current +=
            (targetAutoSpeed - autoSpeedRef.current) * (1 - Math.exp(-4.5 * dt));

          if (Math.abs(autoSpeedRef.current) > 0.0001) {
            rotYRef.current += autoSpeedRef.current * dt;
            changed = true;
          }

          // Gently relax vertical tilt back toward REST_TILT_X
          const tiltDiff = REST_TILT_X - rotXRef.current;
          if (Math.abs(tiltDiff) > 0.002) {
            rotXRef.current += tiltDiff * (1 - Math.exp(-2.5 * dt));
            changed = true;
          }
        }

        if (changed) {
          projectPoints();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, projectPoints]);

  // Pointer Events for mouse & touch dragging
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;

    pointerDownRef.current = true;
    lastXRef.current = e.clientX;
    lastYRef.current = e.clientY;
    lastTimeRef.current = performance.now();
    velYRef.current = 0;
    velXRef.current = 0;
    setIsDragging(true);

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if unsupported
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current) return;

    const now = performance.now();
    const dx = e.clientX - lastXRef.current;
    const dy = e.clientY - lastYRef.current;
    const dt = Math.max(0.004, (now - lastTimeRef.current) / 1000);

    const sensitivityY = 1 / Math.max(130, radiusXRef.current);
    const sensitivityX = 1 / Math.max(160, radiusYRef.current * 1.4);

    const dRotY = dx * sensitivityY;
    const dRotX = -dy * sensitivityX;

    rotYRef.current += dRotY;
    rotXRef.current = Math.max(-MAX_TILT_X, Math.min(MAX_TILT_X, rotXRef.current + dRotX));

    velYRef.current = velYRef.current * 0.55 + (dRotY / dt) * 0.45;
    velXRef.current = velXRef.current * 0.55 + (dRotX / dt) * 0.45;

    lastXRef.current = e.clientX;
    lastYRef.current = e.clientY;
    lastTimeRef.current = now;
    projectPoints();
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

    velYRef.current = Math.max(-MAX_RELEASE_VEL, Math.min(MAX_RELEASE_VEL, velYRef.current));
    velXRef.current = Math.max(-MAX_RELEASE_VEL * 0.5, Math.min(MAX_RELEASE_VEL * 0.5, velXRef.current));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 0.28;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      rotYRef.current -= step;
      projectPoints();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      rotYRef.current += step;
      projectPoints();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      rotXRef.current = Math.max(-MAX_TILT_X, rotXRef.current - step * 0.5);
      projectPoints();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      rotXRef.current = Math.min(MAX_TILT_X, rotXRef.current + step * 0.5);
      projectPoints();
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      isFocusedRef.current = false;
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative rounded-xl border border-theme-border bg-theme-surface shadow-xs overflow-hidden"
    >
      {/* Interactive 3D Orbit Stage */}
      <div
        ref={stageRef}
        role="region"
        aria-label="Interactive 3D technology orbit"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          setHoveredItem(null);
        }}
        onFocus={() => {
          isFocusedRef.current = true;
        }}
        onBlur={handleBlur}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative w-full h-[290px] sm:h-[360px] lg:h-[440px] select-none touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]/40 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Subtle Elliptical Orbital Rings (9-12% opacity) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="w-[82%] h-[76%] rounded-full border border-theme-text/[0.09] rotate-[-12deg]" />
          <div className="absolute w-[70%] h-[84%] rounded-full border border-[var(--accent-color)]/[0.12] rotate-[18deg]" />
        </div>

        {/* Stationary Central Accent Label */}
        <div
          aria-hidden="true"
          style={{ zIndex: 40 }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="font-editorial-serif italic text-3xl sm:text-4xl lg:text-[2.75rem] text-[var(--accent-color)] tracking-tight select-none">
            Development
          </span>
        </div>

        {/* 3D Projected Technology Labels */}
        {toolsData.map((tech, idx) => {
          const isLearning = tech.tagline.toLowerCase().includes("currently learning");
          return (
            <div
              key={tech.name}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              onMouseEnter={() => setHoveredItem(tech)}
              onMouseLeave={() => setHoveredItem((prev) => (prev?.name === tech.name ? null : prev))}
              className="absolute top-1/2 left-1/2 will-change-transform"
            >
              <div
                className={`inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-md text-[11px] sm:text-[13px] font-medium whitespace-nowrap border transition-colors duration-150 ${
                  isLearning
                    ? "bg-theme-elevated/90 border-dashed border-theme-borderStrong text-theme-secondary hover:border-[var(--accent-color)] hover:text-theme-text"
                    : "bg-theme-surface/95 border-theme-border text-theme-text hover:border-[var(--accent-color)] hover:scale-105"
                }`}
              >
                <SkillIcon name={tech.name} className="w-3.5 h-3.5 shrink-0" />
                <span>{tech.name}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Bar: Hover Status / Drag Hint & Pause/Play Control */}
      <div className="px-4 py-2.5 border-t border-theme-border bg-theme-elevated/60 flex items-center justify-between gap-3 text-xs">
        <div className="min-w-0 truncate text-theme-secondary">
          {hoveredItem ? (
            <span>
              <strong className="font-medium text-theme-text">{hoveredItem.name}</strong>
              <span className="text-theme-muted"> · {hoveredItem.category}</span>
              {hoveredItem.tagline.toLowerCase().includes("currently learning") && (
                <span className="text-[var(--accent-color)]"> (Currently learning)</span>
              )}
            </span>
          ) : (
            <span className="font-mono text-[11px] text-theme-muted">Drag to explore</span>
          )}
        </div>

        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded border border-theme-border bg-theme-surface text-theme-secondary hover:text-theme-text hover:border-theme-borderStrong transition-colors shrink-0"
            aria-label={isPaused ? "Play technology orbit" : "Pause technology orbit"}
            aria-pressed={isPaused}
          >
            {isPaused ? (
              <>
                <Play className="w-3 h-3" />
                <span className="text-[11px] font-medium">Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3" />
                <span className="text-[11px] font-medium">Pause</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

