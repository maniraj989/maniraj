"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  computeContributionMetrics,
  ContributionMetrics,
  fetchGitHubCalendarData,
  fetchGitHubUserData,
  GitHubStats,
  MonthLabel,
  WeekContributions,
} from "@/lib/github";
import SectionReveal from "./SectionReveal";
import ContributionStats from "./ContributionStats";
import GithubContributionGraph from "./GithubContributionGraph";

export default function GithubActivity() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [metrics, setMetrics] = useState<ContributionMetrics | null>(null);
  const [weeks, setWeeks] = useState<WeekContributions[]>([]);
  const [monthLabels, setMonthLabels] = useState<MonthLabel[]>([]);
  const [totalContributions, setTotalContributions] = useState<number | null>(null);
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
      { threshold: 0.1 }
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
          setMetrics(computeContributionMetrics(calendarResult.contributions));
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

  return (
    <section ref={sectionRef} id="github" className="py-16 md:py-20 bg-theme-alt border-b border-theme-border">
      <SectionReveal className="max-w-editorial mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 pb-4 border-b border-theme-border">
          <div>
            <p className="text-xs font-mono font-medium tracking-[0.18em] uppercase text-[var(--accent-color)] mb-1.5">
              Open Source
            </p>
            <h2 className="font-editorial-serif text-[clamp(2.25rem,4.2vw,3.5rem)] font-normal tracking-tight text-theme-text leading-[1.05]">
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

        {/* Compact Primary Statistics */}
        <ContributionStats
          metrics={metrics}
          userStats={stats}
          totalContributions={totalContributions}
          isLoading={isLoading}
          hasError={hasError}
          isInView={isInView}
        />

        {/* Single Primary Visualization Container */}
        {isLoading ? (
          <div className="p-6 rounded-xl bg-theme-surface border border-theme-border shadow-sm text-center text-sm text-theme-secondary" role="status">
            Loading GitHub contribution history...
          </div>
        ) : hasError ? (
          <div className="p-6 rounded-xl bg-theme-surface border border-theme-border shadow-sm text-center space-y-2">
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
          <GithubContributionGraph
            weeks={weeks}
            monthLabels={monthLabels}
            metrics={metrics}
            isCached={isCached}
            isInView={isInView}
          />
        )}
      </SectionReveal>
    </section>
  );
}
