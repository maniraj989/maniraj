"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, BookOpen, Calendar, GitCommit } from "lucide-react";
import {
  fetchGitHubCalendarData,
  fetchGitHubUserData,
  GitHubStats,
  WeekContributions,
  MonthLabel,
} from "@/lib/github";
import SectionReveal from "./SectionReveal";

function useCountUp(target: number | null, active: boolean, duration = 600): number | null {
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
      const eased = 1 - Math.pow(1 - t, 3); // cubic ease-out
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

export default function GithubActivity() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [weeks, setWeeks] = useState<WeekContributions[]>([]);
  const [monthLabels, setMonthLabels] = useState<MonthLabel[]>([]);
  const [totalContributions, setTotalContributions] = useState<number | null>(null);
  const [activeDays, setActiveDays] = useState<number | null>(null);
  const [isCached, setIsCached] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      setIsLoading(true);
      setHasError(false);

      try {
        const [calendarResult, userResult] = await Promise.all([
          fetchGitHubCalendarData("maniraj989"),
          fetchGitHubUserData("maniraj989"),
        ]);

        if (!isMounted) return;

        if (calendarResult && calendarResult.weeks.length > 0) {
          setWeeks(calendarResult.weeks);
          setMonthLabels(calendarResult.monthLabels);
          setTotalContributions(calendarResult.totalContributions);
          setIsCached(calendarResult.isCached);

          let activeCount = 0;
          calendarResult.weeks.forEach((w) => {
            w.days.forEach((d) => {
              if (d.count > 0) activeCount++;
            });
          });
          setActiveDays(activeCount);
        } else {
          setHasError(true);
        }

        if (userResult) {
          setStats(userResult);
        }
      } catch (err) {
        console.error("Error loading GitHub data:", err);
        if (isMounted) setHasError(true);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  const canAnimateNumbers = isInView && !isLoading && !hasError;
  const animatedContributions = useCountUp(totalContributions, canAnimateNumbers);
  const animatedRepos = useCountUp(stats ? stats.publicRepos : null, isInView && !isLoading && stats !== null);
  const animatedActiveDays = useCountUp(activeDays, canAnimateNumbers);

  const getCellColor = (level: number) => {
    switch (level) {
      case 1:
        return "bg-emerald-900/60 dark:bg-[#0e4429]";
      case 2:
        return "bg-emerald-700/80 dark:bg-[#006d32]";
      case 3:
        return "bg-emerald-500 dark:bg-[#26a641]";
      case 4:
        return "bg-emerald-400 dark:bg-[#39d353]";
      default:
        return "bg-theme-elevated";
    }
  };

  const formatDateTooltip = (dateStr: string, count: number) => {
    try {
      const d = new Date(dateStr + "T00:00:00");
      const formatted = d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      if (count === 0) return `No contributions on ${formatted}`;
      return `${count} contribution${count === 1 ? "" : "s"} on ${formatted}`;
    } catch {
      return `${dateStr}: ${count} contributions`;
    }
  };

  return (
    <section ref={sectionRef} id="github" className="py-20 md:py-28 bg-theme-alt border-b border-theme-border">
      <SectionReveal className="max-w-editorial mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-theme-border">
          <div>
            <p className="text-xs font-mono font-medium tracking-[0.18em] uppercase text-[var(--accent-color)] mb-2">
              Open Source
            </p>
            <h2 className="font-editorial-serif text-[clamp(2.5rem,4.5vw,3.75rem)] font-normal tracking-tight text-theme-text leading-[1.05]">
              GitHub Activity
            </h2>
          </div>

          <a
            href={stats?.profileUrl || "https://github.com/maniraj989"}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1.5 min-h-[36px] text-sm font-medium text-theme-secondary hover:text-theme-text transition-colors shrink-0"
          >
            <span>github.com/maniraj989</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Genuine GitHub Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
          <div className="p-5 rounded-xl bg-theme-surface border border-theme-border shadow-xs flex items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center shrink-0">
              <GitCommit className="w-5 h-5 text-[var(--accent-color)]" aria-hidden="true" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-mono font-bold text-theme-text tracking-tight tabular-nums">
                {isLoading ? "—" : animatedContributions !== null ? animatedContributions : "N/A"}
              </div>
              <div className="text-xs text-theme-secondary mt-0.5">
                Contributions (last year)
              </div>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-theme-surface border border-theme-border shadow-xs flex items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 text-theme-text" aria-hidden="true" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-mono font-bold text-theme-text tracking-tight tabular-nums">
                {isLoading ? "—" : animatedRepos !== null ? animatedRepos : "N/A"}
              </div>
              <div className="text-xs text-theme-secondary mt-0.5">
                Public repositories
              </div>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-theme-surface border border-theme-border shadow-xs flex items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-emerald-500" aria-hidden="true" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-mono font-bold text-theme-text tracking-tight tabular-nums">
                {isLoading ? "—" : animatedActiveDays !== null ? animatedActiveDays : "N/A"}
              </div>
              <div className="text-xs text-theme-secondary mt-0.5">
                Active commit days
              </div>
            </div>
          </div>
        </div>

        {/* Contribution Graph Container */}
        <div className="p-5 sm:p-7 rounded-xl bg-theme-surface border border-theme-border shadow-sm">
          {isLoading ? (
            <div className="py-12 text-center text-sm text-theme-secondary" role="status">
              Loading GitHub contribution history...
            </div>
          ) : hasError ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm text-theme-secondary">
                Unable to load GitHub contribution data right now.
              </p>
              <a
                href="https://github.com/maniraj989"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-color)] hover:underline"
              >
                <span>View activity directly on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto no-scrollbar pb-2">
                <div className="min-w-[740px]">
                  {/* Month Labels */}
                  <div className="relative h-4 mb-2.5 pl-8">
                    {monthLabels.map((m, idx) => (
                      <span
                        key={`${m.label}-${idx}`}
                        style={{ left: `${32 + m.colIndex * 14}px` }}
                        className="absolute text-[11px] font-mono text-theme-secondary select-none"
                      >
                        {m.label}
                      </span>
                    ))}
                  </div>

                  {/* Day Grid */}
                  <div className="flex gap-[4px]">
                    <div className="flex flex-col justify-between text-[10px] text-theme-muted font-mono pr-2 select-none h-[98px]">
                      <span>Mon</span>
                      <span>Wed</span>
                      <span>Fri</span>
                    </div>

                    <div className="flex gap-[4px]">
                      {weeks.map((week, wIdx) => (
                        <div key={wIdx} className="flex flex-col gap-[4px]">
                          {week.days.map((day, dIdx) => (
                            <div
                              key={`${day.date}-${dIdx}`}
                              title={formatDateTooltip(day.date, day.count)}
                              className={`w-[10px] h-[10px] rounded-[2px] transition-transform duration-150 hover:scale-125 hover:relative hover:z-10 ${getCellColor(
                                day.level
                              )}`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer & Legend */}
              <div className="mt-5 pt-4 border-t border-theme-border flex flex-wrap items-center justify-between gap-3 text-xs text-theme-secondary">
                <div className="flex items-center gap-2.5">
                  <span>52-week contribution timeline</span>
                  {isCached && (
                    <span className="px-2 py-0.5 rounded bg-theme-elevated border border-theme-border text-[11px] font-mono text-theme-secondary">
                      Cached data
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-[11px]">
                  <span>Less</span>
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-theme-elevated" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-900/60 dark:bg-[#0e4429]" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-700/80 dark:bg-[#006d32]" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-500 dark:bg-[#26a641]" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-400 dark:bg-[#39d353]" aria-hidden="true" />
                  <span>More</span>
                </div>
              </div>
            </>
          )}
        </div>
      </SectionReveal>
    </section>
  );
}
