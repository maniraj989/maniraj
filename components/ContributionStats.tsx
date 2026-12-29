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
  const animatedRepos = useCountUp(
    userStats ? userStats.publicRepos : null,
    isInView && !isLoading && userStats !== null
  );
  const animatedActiveDays = useCountUp(metrics ? metrics.activeDays : null, canAnimate);
  const animatedLongestStreak = useCountUp(metrics ? metrics.longestStreak : null, canAnimate);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4">
      <div className="px-4 py-3.5 lg:h-[96px] rounded-xl bg-theme-surface border border-theme-border shadow-xs flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center shrink-0">
          <GitCommit className="w-4 h-4 text-[var(--accent-color)]" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <div className="text-xl sm:text-2xl font-mono font-bold text-theme-text tracking-tight tabular-nums leading-none">
            {isLoading ? "—" : animatedTotal !== null ? animatedTotal : "N/A"}
          </div>
          <div className="text-xs text-theme-secondary truncate mt-1.5">
            Total contributions
          </div>
        </div>
      </div>

      <div className="px-4 py-3.5 lg:h-[96px] rounded-xl bg-theme-surface border border-theme-border shadow-xs flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center shrink-0">
          <BookOpen className="w-4 h-4 text-theme-text" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <div className="text-xl sm:text-2xl font-mono font-bold text-theme-text tracking-tight tabular-nums leading-none">
            {isLoading ? "—" : animatedRepos !== null ? animatedRepos : "N/A"}
          </div>
          <div className="text-xs text-theme-secondary truncate mt-1.5">
            Public repositories
          </div>
        </div>
      </div>

      <div className="px-4 py-3.5 lg:h-[96px] rounded-xl bg-theme-surface border border-theme-border shadow-xs flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center shrink-0">
          <Calendar className="w-4 h-4 text-emerald-500" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <div className="text-xl sm:text-2xl font-mono font-bold text-theme-text tracking-tight tabular-nums leading-none">
            {isLoading ? "—" : animatedActiveDays !== null ? animatedActiveDays : "N/A"}
          </div>
          <div className="text-xs text-theme-secondary truncate mt-1.5">
            Active days
          </div>
        </div>
      </div>

      <div className="px-4 py-3.5 lg:h-[96px] rounded-xl bg-theme-surface border border-theme-border shadow-xs flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center shrink-0">
          <Flame className="w-4 h-4 text-[var(--accent-color)]" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <div className="text-xl sm:text-2xl font-mono font-bold text-theme-text tracking-tight tabular-nums leading-none">
            {isLoading ? "—" : animatedLongestStreak !== null ? `${animatedLongestStreak}d` : "N/A"}
          </div>
          <div className="text-xs text-theme-secondary truncate mt-1.5">
            Longest streak
          </div>
        </div>
      </div>
    </div>
  );
}
