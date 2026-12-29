"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Calendar, Flame, GitCommit } from "lucide-react";
import { ContributionMetrics, GitHubStats } from "@/lib/github";

function useCountUp(target: number | null, active: boolean, duration = 700): number | null {
  const [display, setDisplay] = useState<number | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (target === null || !active) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || hasAnimatedRef.current) {
      setDisplay(target);
      hasAnimatedRef.current = true;
      return;
    }

    hasAnimatedRef.current = true;
    let rafId: number;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * target));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, active, duration]);

  return display;
}

function formatShortDate(dateStr: string | null): string {
  if (!dateStr) return "";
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

export default function ContributionStats({
  metrics,
  userStats,
  totalContributions,
  isLoading,
  hasError,
  isInView,
}: {
  metrics: ContributionMetrics | null;
  userStats: GitHubStats | null;
  totalContributions: number | null;
  isLoading: boolean;
  hasError: boolean;
  isInView: boolean;
}) {
  const canAnimate = isInView && !isLoading && !hasError;

  const animatedTotal = useCountUp(totalContributions, canAnimate);
  const animatedRepos = useCountUp(userStats ? userStats.publicRepos : null, isInView && !isLoading && userStats !== null);
  const animatedActiveDays = useCountUp(metrics ? metrics.activeDays : null, canAnimate);
  const animatedLongestStreak = useCountUp(metrics ? metrics.longestStreak : null, canAnimate);

  return (
    <div className="space-y-4 mb-6">
      {/* Primary Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 sm:p-5 rounded-xl bg-theme-surface border border-theme-border shadow-xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center shrink-0">
            <GitCommit className="w-5 h-5 text-[var(--accent-color)]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-mono font-bold text-theme-text tracking-tight tabular-nums">
              {isLoading ? "—" : animatedTotal !== null ? animatedTotal : "N/A"}
            </div>
            <div className="text-xs text-theme-secondary truncate">
              Total contributions
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-xl bg-theme-surface border border-theme-border shadow-xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-theme-text" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-mono font-bold text-theme-text tracking-tight tabular-nums">
              {isLoading ? "—" : animatedRepos !== null ? animatedRepos : "N/A"}
            </div>
            <div className="text-xs text-theme-secondary truncate">
              Public repositories
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-xl bg-theme-surface border border-theme-border shadow-xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5 text-emerald-500" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-mono font-bold text-theme-text tracking-tight tabular-nums">
              {isLoading ? "—" : animatedActiveDays !== null ? animatedActiveDays : "N/A"}
            </div>
            <div className="text-xs text-theme-secondary truncate">
              Active days
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-xl bg-theme-surface border border-theme-border shadow-xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5 text-[var(--accent-color)]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-mono font-bold text-theme-text tracking-tight tabular-nums">
              {isLoading ? "—" : animatedLongestStreak !== null ? `${animatedLongestStreak}d` : "N/A"}
            </div>
            <div className="text-xs text-theme-secondary truncate">
              Longest streak
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Genuine Calendar Metrics */}
      {!isLoading && !hasError && metrics && (
        <div className="px-4 py-3 rounded-lg bg-theme-surface border border-theme-border flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
            <span>
              <span className="text-theme-muted">Peak day: </span>
              <strong className="font-mono text-theme-text">
                {metrics.highestCount} {metrics.highestCount === 1 ? "contribution" : "contributions"}
              </strong>
              {metrics.highestDate && (
                <span className="text-theme-secondary"> ({formatShortDate(metrics.highestDate)})</span>
              )}
            </span>

            <span>
              <span className="text-theme-muted">Daily avg: </span>
              <strong className="font-mono text-theme-text">{metrics.averagePerDay}</strong>
            </span>

            <span>
              <span className="text-theme-muted">Current streak: </span>
              <strong className="font-mono text-theme-text">{metrics.currentStreak}d</strong>
            </span>
          </div>

          {metrics.startDate && metrics.endDate && (
            <span className="font-mono text-[11px] text-theme-muted">
              {formatShortDate(metrics.startDate)} – {formatShortDate(metrics.endDate)}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

