"use client";

import { useEffect, useRef, useState } from "react";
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

  const items = [
    {
      label: "Total contributions",
      value: isLoading ? "—" : animatedTotal !== null ? String(animatedTotal) : "N/A",
    },
    {
      label: "Public repositories",
      value: isLoading ? "—" : animatedRepos !== null ? String(animatedRepos) : "N/A",
    },
    {
      label: "Active days",
      value: isLoading ? "—" : animatedActiveDays !== null ? String(animatedActiveDays) : "N/A",
    },
    {
      label: "Longest streak",
      value: isLoading
        ? "—"
        : animatedLongestStreak !== null
        ? `${animatedLongestStreak}d`
        : "N/A",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-3 pb-4 mb-3 border-b border-theme-border sm:divide-x divide-theme-border">
      {items.map((item, idx) => (
        <div
          key={item.label}
          className={`${idx > 0 ? "sm:pl-5" : ""} ${idx < 3 ? "sm:pr-4" : ""}`}
        >
          <div className="text-2xl sm:text-[26px] font-mono font-bold text-theme-text tracking-tight tabular-nums leading-none">
            {item.value}
          </div>
          <div className="text-xs text-theme-secondary mt-1">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
