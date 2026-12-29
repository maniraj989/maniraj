"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Pause, Play, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import {
  ContributionMetrics,
  DayContribution,
  GitHubStats,
  MonthLabel,
  WeekContributions,
} from "@/lib/github";
import ContributionStats from "./ContributionStats";
import ContributionGraph2D from "./ContributionGraph2D";
import type { ContributionGraph3DHandle } from "./ContributionGraph3D";

const ContributionGraph3D = dynamic(() => import("./ContributionGraph3D"), {
  ssr: false,
  loading: () => (
    <div
      className="w-full h-[220px] sm:h-[280px] lg:h-[320px] flex items-center justify-center text-xs font-mono text-theme-muted"
      aria-hidden="true"
    >
      Loading 3D visualization...
    </div>
  ),
});

type GraphMode = "2d" | "3d";
const STORAGE_KEY = "mani-github-graph-mode";

const LEVEL_LABELS: Record<number, string> = {
  0: "None",
  1: "Low",
  2: "Moderate",
  3: "High",
  4: "Peak",
};

function formatDate(dateStr: string): string {
  try {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function GithubContributionGraph({
  weeks,
  monthLabels,
  metrics,
  userStats,
  totalContributions,
  isLoading,
  hasError,
  isCached,
  isInView,
}: {
  weeks: WeekContributions[];
  monthLabels: MonthLabel[];
  metrics: ContributionMetrics | null;
  userStats: GitHubStats | null;
  totalContributions: number | null;
  isLoading: boolean;
  hasError: boolean;
  isCached: boolean;
  isInView: boolean;
}) {
  const [graphMode, setGraphMode] = useState<GraphMode>("3d");
  const [isPaused, setIsPaused] = useState(false);
  const [inspectedDay, setInspectedDay] = useState<DayContribution | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const graph3DRef = useRef<ContributionGraph3DHandle>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "2d" || saved === "3d") {
        setGraphMode(saved);
      }
    } catch {
      // Ignore storage access errors
    }

    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleModeChange = (mode: GraphMode) => {
    setGraphMode(mode);
    setInspectedDay(null);
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <div className="p-4 sm:p-5 rounded-xl bg-theme-surface border border-theme-border shadow-sm">
      {/* Primary Statistics Row */}
      <ContributionStats
        metrics={metrics}
        userStats={userStats}
        totalContributions={totalContributions}
        isLoading={isLoading}
        hasError={hasError}
        isInView={isInView}
      />

      {/* Compact Control Toolbar */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2.5">
        <div className="min-h-[22px] flex items-center text-xs">
          {inspectedDay ? (
            <div className="flex flex-wrap items-center gap-2 text-theme-text">
              <span className="font-mono font-semibold">
                {inspectedDay.count} {inspectedDay.count === 1 ? "contribution" : "contributions"}
              </span>
              <span className="text-theme-muted">on</span>
              <span className="font-medium">{formatDate(inspectedDay.date)}</span>
              <span className="px-1.5 py-0.5 rounded bg-theme-elevated border border-theme-border text-[10px] font-mono text-theme-secondary">
                {LEVEL_LABELS[inspectedDay.level] ?? "None"}
              </span>
            </div>
          ) : (
            <span className="font-mono text-[11px] text-theme-muted">
              {graphMode === "3d" ? "Drag to rotate" : "Hover or focus cells"}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {graphMode === "3d" && !isLoading && !hasError && (
            <>
              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  className="inline-flex items-center justify-center w-9 h-9 sm:w-7 sm:h-7 rounded border border-theme-border bg-theme-elevated text-theme-secondary hover:text-theme-text hover:border-theme-borderStrong transition-colors"
                  aria-label={isPaused ? "Resume 3D rotation" : "Pause 3D rotation"}
                  aria-pressed={isPaused}
                  title={isPaused ? "Resume rotation" : "Pause rotation"}
                >
                  {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
              )}
              <button
                type="button"
                onClick={() => graph3DRef.current?.zoomOut()}
                className="inline-flex items-center justify-center w-9 h-9 sm:w-7 sm:h-7 rounded border border-theme-border bg-theme-elevated text-theme-secondary hover:text-theme-text hover:border-theme-borderStrong transition-colors"
                aria-label="Zoom out 3D graph"
                title="Zoom out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => graph3DRef.current?.zoomIn()}
                className="inline-flex items-center justify-center w-9 h-9 sm:w-7 sm:h-7 rounded border border-theme-border bg-theme-elevated text-theme-secondary hover:text-theme-text hover:border-theme-borderStrong transition-colors"
                aria-label="Zoom in 3D graph"
                title="Zoom in"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => graph3DRef.current?.resetView()}
                className="inline-flex items-center justify-center w-9 h-9 sm:w-7 sm:h-7 rounded border border-theme-border bg-theme-elevated text-theme-secondary hover:text-theme-text hover:border-theme-borderStrong transition-colors"
                aria-label="Reset 3D camera view"
                title="Reset camera"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          {/* 2D | 3D Switcher */}
          <div
            role="group"
            aria-label="Contribution graph mode"
            className="inline-flex items-center p-0.5 rounded-md bg-theme-elevated border border-theme-border ml-1"
          >
            <button
              type="button"
              onClick={() => handleModeChange("2d")}
              aria-pressed={graphMode === "2d"}
              className={`px-3 sm:px-2.5 h-8 sm:h-6 rounded text-xs sm:text-[11px] font-mono font-semibold transition-colors duration-150 ${graphMode === "2d"
                  ? "bg-[var(--accent-color)] text-[#0C0D10] shadow-xs"
                  : "text-theme-secondary hover:text-theme-text"
                }`}
            >
              2D
            </button>
            <button
              type="button"
              onClick={() => handleModeChange("3d")}
              aria-pressed={graphMode === "3d"}
              className={`px-3 sm:px-2.5 h-8 sm:h-6 rounded text-xs sm:text-[11px] font-mono font-semibold transition-colors duration-150 ${graphMode === "3d"
                  ? "bg-[var(--accent-color)] text-[#0C0D10] shadow-xs"
                  : "text-theme-secondary hover:text-theme-text"
                }`}
            >
              3D
            </button>
          </div>
        </div>
      </div>

      {/* Graph Canvas or Loading/Error */}
      {isLoading ? (
        <div className="py-16 text-center text-sm text-theme-secondary" role="status">
          Loading GitHub contribution history...
        </div>
      ) : hasError ? (
        <div className="py-14 text-center text-sm text-theme-secondary">
          Unable to load GitHub contribution data right now.
        </div>
      ) : (
        <div key={graphMode} className="tab-fade-slide">
          {graphMode === "2d" ? (
            <ContributionGraph2D
              weeks={weeks}
              monthLabels={monthLabels}
              selectedDay={inspectedDay}
              onSelectDay={setInspectedDay}
            />
          ) : (
            <ContributionGraph3D
              ref={graph3DRef}
              weeks={weeks}
              isInView={isInView}
              isPaused={isPaused}
              hoveredDay={inspectedDay}
              onHoverDay={setInspectedDay}
            />
          )}
        </div>
      )}

      {/* Compact Footer with Secondary Metrics & Legend */}
      <div className="mt-2 pt-3 border-t border-theme-border flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[11px] text-theme-secondary">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {metrics && (
            <>
              <span>
                <span className="text-theme-muted">Peak: </span>
                <strong className="font-mono text-theme-text">{metrics.highestCount}</strong>
                {metrics.highestDate && (
                  <span className="text-theme-muted"> ({formatDate(metrics.highestDate)})</span>
                )}
              </span>
              <span>
                <span className="text-theme-muted">Avg: </span>
                <strong className="font-mono text-theme-text">{metrics.averagePerDay}/d</strong>
              </span>
              <span>
                <span className="text-theme-muted">Streak: </span>
                <strong className="font-mono text-theme-text">{metrics.currentStreak}d</strong>
              </span>
              {metrics.startDate && metrics.endDate && (
                <span className="font-mono text-theme-muted hidden sm:inline">
                  {formatDate(metrics.startDate)} – {formatDate(metrics.endDate)}
                </span>
              )}
            </>
          )}

          {isCached && (
            <span className="px-1.5 py-0.5 rounded bg-theme-elevated border border-theme-border text-[10px] font-mono text-theme-secondary">
              Cached data
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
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
