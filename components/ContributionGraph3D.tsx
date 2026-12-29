"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { DayContribution, WeekContributions } from "@/lib/github";
import { useTheme } from "./ThemeContext";

const DEFAULT_YAW = -0.62;
const DEFAULT_PITCH = 0.54;
const DEFAULT_ZOOM = 1.0;

const MIN_YAW = -1.25;
const MAX_YAW = 0.25;
const MIN_PITCH = 0.3;
const MAX_PITCH = 0.88;
const MIN_ZOOM = 0.75;
const MAX_ZOOM = 1.45;

const LEVEL_LABELS: Record<number, string> = {
  0: "None",
  1: "Low",
  2: "Moderate",
  3: "High",
  4: "Peak",
};

interface FaceColors {
  top: string;
  left: string;
  right: string;
}

const DARK_PALETTE: Record<number, FaceColors> = {
  0: { top: "#1C2128", left: "#161B22", right: "#12161C" },
  1: { top: "#0E4429", left: "#0A3620", right: "#072918" },
  2: { top: "#006D32", left: "#005728", right: "#00441F" },
  3: { top: "#26A641", left: "#1F8A36", right: "#186E2B" },
  4: { top: "#39D353", left: "#2DB545", right: "#239136" },
};

const LIGHT_PALETTE: Record<number, FaceColors> = {
  0: { top: "#E4E4E7", left: "#D4D4D8", right: "#C4C4C9" },
  1: { top: "#9BE9A8", left: "#7ED88E", right: "#64C475" },
  2: { top: "#40C463", left: "#32A852", right: "#268C42" },
  3: { top: "#30A14E", left: "#26853F", right: "#1E6B32" },
  4: { top: "#216E39", left: "#19572C", right: "#134221" },
};

interface HitBox {
  day: DayContribution;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  depth: number;
}

function formatDate(dateStr: string): string {
  try {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function ContributionGraph3D({
  weeks,
  isCached,
  isInView,
}: {
  weeks: WeekContributions[];
  isCached: boolean;
  isInView: boolean;
}) {
  const { mode } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [hoveredDay, setHoveredDay] = useState<DayContribution | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Camera & animation refs (no per-frame React re-renders)
  const yawRef = useRef(DEFAULT_YAW);
  const pitchRef = useRef(DEFAULT_PITCH);
  const zoomRef = useRef(DEFAULT_ZOOM);
  const targetCamRef = useRef<{ yaw: number; pitch: number; zoom: number } | null>(null);

  const velYawRef = useRef(0);
  const velPitchRef = useRef(0);

  const revealStartRef = useRef<number | null>(null);
  const hasRevealedRef = useRef(false);
  const needsDrawRef = useRef(true);
  const hitBoxesRef = useRef<HitBox[]>([]);
  const hoveredDateRef = useRef<string | null>(null);
  const isTabVisibleRef = useRef(true);
  const isInViewRef = useRef(isInView);
  const reducedMotionRef = useRef(false);

  const pointerDownRef = useRef(false);
  const dragMovedRef = useRef(false);
  const startPosRef = useRef({ x: 0, y: 0 });
  const lastPosRef = useRef({ x: 0, y: 0, time: 0 });

  useEffect(() => {
    isInViewRef.current = isInView;
    if (isInView && !hasRevealedRef.current) {
      needsDrawRef.current = true;
    }
  }, [isInView]);

  useEffect(() => {
    needsDrawRef.current = true;
  }, [mode, weeks]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    if (mq.matches) {
      hasRevealedRef.current = true;
    }
    const handleChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      if (e.matches) hasRevealedRef.current = true;
      needsDrawRef.current = true;
    };
    mq.addEventListener("change", handleChange);

    const handleVisibility = () => {
      isTabVisibleRef.current = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      mq.removeEventListener("change", handleChange);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // Compute max contribution count for readable height scaling
  const maxCount = Math.max(
    1,
    ...weeks.flatMap((w) => w.days.map((d) => d.count || 0))
  );

  const drawScene = useCallback(
    (now: number) => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width === 0 || height === 0) return;

      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Entrance animation progress [0..1]
      let globalReveal = 1;
      if (!hasRevealedRef.current && !reducedMotionRef.current) {
        if (isInViewRef.current) {
          if (revealStartRef.current === null) {
            revealStartRef.current = now;
          }
          const elapsed = now - revealStartRef.current;
          if (elapsed >= 1100) {
            hasRevealedRef.current = true;
            globalReveal = 1;
          } else {
            globalReveal = elapsed / 1100;
            needsDrawRef.current = true;
          }
        } else {
          globalReveal = 0;
        }
      }

      const numWeeks = weeks.length;
      const numDays = 7;
      if (numWeeks === 0) {
        ctx.restore();
        return;
      }

      const yaw = yawRef.current;
      const pitch = pitchRef.current;
      const zoom = zoomRef.current;

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      // Scale grid cleanly to container size
      const baseScale = Math.min(width / 66, height / 36) * zoom;
      const step = baseScale * 1.0;
      const halfCol = step * 0.38;
      const maxBarH = baseScale * 7.2;

      const centerX = width * 0.5;
      const centerY = height * 0.6;

      const project = (wx: number, wy: number, wz: number) => {
        // Rotate around Y (yaw), then X (pitch)
        const x1 = wx * cosY + wz * sinY;
        const z1 = -wx * sinY + wz * cosY;
        const y2 = wy * cosP - z1 * sinP;
        const z2 = wy * sinP + z1 * cosP;
        return {
          sx: centerX + x1,
          sy: centerY - y2,
          depth: z2,
        };
      };

      const palette = mode === "dark" ? DARK_PALETTE : LIGHT_PALETTE;
      const accentColor =
        getComputedStyle(document.documentElement).getPropertyValue("--accent-color").trim() ||
        "#F97316";

      interface RenderPrism {
        day: DayContribution;
        wIdx: number;
        dIdx: number;
        wx: number;
        wz: number;
        h: number;
        depth: number;
      }

      const prisms: RenderPrism[] = [];
      const halfW = (numWeeks - 1) / 2;
      const halfD = (numDays - 1) / 2;

      for (let w = 0; w < numWeeks; w++) {
        const week = weeks[w];
        for (let d = 0; d < week.days.length; d++) {
          const day = week.days[d];
          const wx = (w - halfW) * step;
          const wz = (d - halfD) * step;

          // Chronological stagger wave
          let colReveal = 1;
          if (globalReveal < 1) {
            const delay = (w / numWeeks) * 0.45;
            const localT = Math.max(0, Math.min(1, (globalReveal - delay) / 0.55));
            colReveal = 1 - Math.pow(1 - localT, 3);
          }

          const rawH =
            day.count > 0
              ? Math.max(baseScale * 0.65, (Math.sqrt(day.count) / Math.sqrt(maxCount)) * maxBarH)
              : baseScale * 0.16;

          const h = rawH * colReveal;
          const centerProj = project(wx, h * 0.5, wz);

          prisms.push({
            day,
            wIdx: w,
            dIdx: d,
            wx,
            wz,
            h,
            depth: centerProj.depth,
          });
        }
      }

      // Painter's algorithm: draw farthest first (smallest depth -> largest depth)
      prisms.sort((a, b) => a.depth - b.depth);

      const newHitBoxes: HitBox[] = [];

      for (const p of prisms) {
        const { wx, wz, h, day } = p;
        const colors = palette[day.level] ?? palette[0];
        const isHighlighted = hoveredDateRef.current === day.date;

        const x0 = wx - halfCol;
        const x1 = wx + halfCol;
        const z0 = wz - halfCol;
        const z1 = wz + halfCol;

        // 8 vertices (bottom y=0, top y=h)
        const b00 = project(x0, 0, z0);
        const b10 = project(x1, 0, z0);
        const b11 = project(x1, 0, z1);
        const b01 = project(x0, 0, z1);

        const t00 = project(x0, h, z0);
        const t10 = project(x1, h, z0);
        const t11 = project(x1, h, z1);
        const t01 = project(x0, h, z1);

        // Determine visible vertical faces based on yaw
        const drawFrontZ = cosY >= 0;
        const drawBackZ = cosY < 0;
        const drawRightX = sinY <= 0;
        const drawLeftX = sinY > 0;

        // Left/Right X-facing side
        if (drawRightX) {
          ctx.beginPath();
          ctx.moveTo(t10.sx, t10.sy);
          ctx.lineTo(t11.sx, t11.sy);
          ctx.lineTo(b11.sx, b11.sy);
          ctx.lineTo(b10.sx, b10.sy);
          ctx.closePath();
          ctx.fillStyle = colors.right;
          ctx.fill();
        } else if (drawLeftX) {
          ctx.beginPath();
          ctx.moveTo(t00.sx, t00.sy);
          ctx.lineTo(t01.sx, t01.sy);
          ctx.lineTo(b01.sx, b01.sy);
          ctx.lineTo(b00.sx, b00.sy);
          ctx.closePath();
          ctx.fillStyle = colors.right;
          ctx.fill();
        }

        // Front/Back Z-facing side
        if (drawFrontZ) {
          ctx.beginPath();
          ctx.moveTo(t01.sx, t01.sy);
          ctx.lineTo(t11.sx, t11.sy);
          ctx.lineTo(b11.sx, b11.sy);
          ctx.lineTo(b01.sx, b01.sy);
          ctx.closePath();
          ctx.fillStyle = colors.left;
          ctx.fill();
        } else if (drawBackZ) {
          ctx.beginPath();
          ctx.moveTo(t00.sx, t00.sy);
          ctx.lineTo(t10.sx, t10.sy);
          ctx.lineTo(b10.sx, b10.sy);
          ctx.lineTo(b00.sx, b00.sy);
          ctx.closePath();
          ctx.fillStyle = colors.left;
          ctx.fill();
        }

        // Top face
        ctx.beginPath();
        ctx.moveTo(t00.sx, t00.sy);
        ctx.lineTo(t10.sx, t10.sy);
        ctx.lineTo(t11.sx, t11.sy);
        ctx.lineTo(t01.sx, t01.sy);
        ctx.closePath();
        ctx.fillStyle = colors.top;
        ctx.fill();

        if (isHighlighted) {
          ctx.strokeStyle = accentColor;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        const minX = Math.min(t00.sx, t10.sx, t11.sx, t01.sx, b00.sx, b11.sx);
        const maxX = Math.max(t00.sx, t10.sx, t11.sx, t01.sx, b00.sx, b11.sx);
        const minY = Math.min(t00.sy, t10.sy, t11.sy, t01.sy);
        const maxY = Math.max(b00.sy, b10.sy, b11.sy, b01.sy);

        newHitBoxes.push({
          day,
          minX,
          maxX,
          minY,
          maxY,
          depth: p.depth,
        });
      }

      hitBoxesRef.current = newHitBoxes;
      ctx.restore();
    },
    [maxCount, mode, weeks]
  );

  // ResizeObserver
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleResize = () => {
      needsDrawRef.current = true;
    };

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(handleResize);
      ro.observe(container);
      return () => ro.disconnect();
    }
  }, []);

  // Main animation & physics loop (only draws when camera/entrance needs update)
  useEffect(() => {
    let rafId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (isTabVisibleRef.current) {
        if (targetCamRef.current) {
          const t = targetCamRef.current;
          const lerp = 1 - Math.exp(-8 * dt);
          yawRef.current += (t.yaw - yawRef.current) * lerp;
          pitchRef.current += (t.pitch - pitchRef.current) * lerp;
          zoomRef.current += (t.zoom - zoomRef.current) * lerp;
          needsDrawRef.current = true;

          if (
            Math.abs(t.yaw - yawRef.current) < 0.002 &&
            Math.abs(t.pitch - pitchRef.current) < 0.002 &&
            Math.abs(t.zoom - zoomRef.current) < 0.002
          ) {
            yawRef.current = t.yaw;
            pitchRef.current = t.pitch;
            zoomRef.current = t.zoom;
            targetCamRef.current = null;
          }
        } else if (!pointerDownRef.current && (Math.abs(velYawRef.current) > 0.002 || Math.abs(velPitchRef.current) > 0.002)) {
          yawRef.current = Math.max(MIN_YAW, Math.min(MAX_YAW, yawRef.current + velYawRef.current * dt));
          pitchRef.current = Math.max(MIN_PITCH, Math.min(MAX_PITCH, pitchRef.current + velPitchRef.current * dt));
          const damping = Math.pow(0.92, dt * 60);
          velYawRef.current *= damping;
          velPitchRef.current *= damping;
          if (Math.abs(velYawRef.current) <= 0.002) velYawRef.current = 0;
          if (Math.abs(velPitchRef.current) <= 0.002) velPitchRef.current = 0;
          needsDrawRef.current = true;
        }

        if (needsDrawRef.current) {
          needsDrawRef.current = false;
          drawScene(now);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [drawScene]);

  const hitTest = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Search front-to-back (end of array to start)
    const boxes = hitBoxesRef.current;
    let found: DayContribution | null = null;
    for (let i = boxes.length - 1; i >= 0; i--) {
      const b = boxes[i];
      if (x >= b.minX && x <= b.maxX && y >= b.minY && y <= b.maxY) {
        found = b.day;
        break;
      }
    }

    if ((found?.date ?? null) !== hoveredDateRef.current) {
      hoveredDateRef.current = found?.date ?? null;
      setHoveredDay(found);
      needsDrawRef.current = true;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointerDownRef.current = true;
    dragMovedRef.current = false;
    targetCamRef.current = null;
    velYawRef.current = 0;
    velPitchRef.current = 0;
    startPosRef.current = { x: e.clientX, y: e.clientY };
    lastPosRef.current = { x: e.clientX, y: e.clientY, time: performance.now() };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!pointerDownRef.current) {
      hitTest(e.clientX, e.clientY);
      return;
    }

    const now = performance.now();
    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;
    const dt = Math.max(0.004, (now - lastPosRef.current.time) / 1000);

    if (
      !dragMovedRef.current &&
      (Math.abs(e.clientX - startPosRef.current.x) > 5 ||
        Math.abs(e.clientY - startPosRef.current.y) > 5)
    ) {
      dragMovedRef.current = true;
      setIsDragging(true);
    }

    const dYaw = -dx * 0.005;
    const dPitch = dy * 0.004;

    yawRef.current = Math.max(MIN_YAW, Math.min(MAX_YAW, yawRef.current + dYaw));
    pitchRef.current = Math.max(MIN_PITCH, Math.min(MAX_PITCH, pitchRef.current + dPitch));

    velYawRef.current = velYawRef.current * 0.55 + (dYaw / dt) * 0.45;
    velPitchRef.current = velPitchRef.current * 0.55 + (dPitch / dt) * 0.45;

    lastPosRef.current = { x: e.clientX, y: e.clientY, time: now };
    needsDrawRef.current = true;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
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

    if (!dragMovedRef.current) {
      velYawRef.current = 0;
      velPitchRef.current = 0;
      hitTest(e.clientX, e.clientY);
    } else {
      velYawRef.current = Math.max(-2.5, Math.min(2.5, velYawRef.current));
      velPitchRef.current = Math.max(-1.5, Math.min(1.5, velPitchRef.current));
    }
  };

  const handleResetView = () => {
    velYawRef.current = 0;
    velPitchRef.current = 0;
    if (reducedMotionRef.current) {
      yawRef.current = DEFAULT_YAW;
      pitchRef.current = DEFAULT_PITCH;
      zoomRef.current = DEFAULT_ZOOM;
      needsDrawRef.current = true;
    } else {
      targetCamRef.current = {
        yaw: DEFAULT_YAW,
        pitch: DEFAULT_PITCH,
        zoom: DEFAULT_ZOOM,
      };
    }
  };

  const adjustZoom = (delta: number) => {
    const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoomRef.current + delta));
    if (reducedMotionRef.current) {
      zoomRef.current = nextZoom;
      needsDrawRef.current = true;
    } else {
      targetCamRef.current = {
        yaw: yawRef.current,
        pitch: pitchRef.current,
        zoom: nextZoom,
      };
    }
  };

  return (
    <div>
      {/* Top Inspection & Camera Controls Bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="min-h-[24px] flex items-center">
          {hoveredDay ? (
            <div className="flex flex-wrap items-center gap-2 text-theme-text">
              <span className="font-mono font-semibold">
                {hoveredDay.count} {hoveredDay.count === 1 ? "contribution" : "contributions"}
              </span>
              <span className="text-theme-muted">on</span>
              <span className="font-medium">{formatDate(hoveredDay.date)}</span>
              <span className="px-1.5 py-0.5 rounded bg-theme-elevated border border-theme-border text-[10px] font-mono text-theme-secondary">
                {LEVEL_LABELS[hoveredDay.level] ?? "None"}
              </span>
            </div>
          ) : (
            <span className="text-theme-muted">
              Drag to rotate isometric view · Hover or tap columns to inspect
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => adjustZoom(-0.15)}
            className="inline-flex items-center justify-center w-8 h-8 rounded border border-theme-border bg-theme-elevated text-theme-secondary hover:text-theme-text hover:border-theme-borderStrong transition-colors"
            aria-label="Zoom out 3D graph"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => adjustZoom(0.15)}
            className="inline-flex items-center justify-center w-8 h-8 rounded border border-theme-border bg-theme-elevated text-theme-secondary hover:text-theme-text hover:border-theme-borderStrong transition-colors"
            aria-label="Zoom in 3D graph"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded border border-theme-border bg-theme-elevated text-theme-secondary hover:text-theme-text hover:border-theme-borderStrong transition-colors"
            aria-label="Reset 3D camera view"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="text-[11px] font-medium">Reset</span>
          </button>
        </div>
      </div>

      {/* Isometric 3D Canvas Stage */}
      <div
        ref={containerRef}
        className="relative w-full h-[260px] sm:h-[320px] lg:h-[360px] rounded-lg bg-theme-elevated/40 border border-theme-border/60 overflow-hidden"
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Interactive 3D isometric GitHub contribution graph"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={() => {
            if (hoveredDateRef.current !== null) {
              hoveredDateRef.current = null;
              setHoveredDay(null);
              needsDrawRef.current = true;
            }
          }}
          className={`block w-full h-full touch-pan-y ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        />
      </div>

      {/* Footer & Legend */}
      <div className="mt-4 pt-3.5 border-t border-theme-border flex flex-wrap items-center justify-between gap-3 text-xs text-theme-secondary">
        <div className="flex items-center gap-2.5">
          <span>Isometric 52-week contribution skyline</span>
          {isCached && (
            <span className="px-2 py-0.5 rounded bg-theme-elevated border border-theme-border text-[11px] font-mono text-theme-secondary">
              Cached data
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-[11px]">
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-[2px] bg-theme-elevated" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-200 dark:bg-[#0e4429]" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-400 dark:bg-[#006d32]" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-500 dark:bg-[#26a641]" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-600 dark:bg-[#39d353]" aria-hidden="true" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
}

