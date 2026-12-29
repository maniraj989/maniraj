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
      { threshold: 0.05, rootMargin: "350px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;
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
  }, [isInView]);

  return (
    <section ref={sectionRef} id="github" className="cv-auto py-12 sm:py-14 md:py-16 bg-theme-alt border-b border-theme-border">
      <SectionReveal className="max-w-editorial mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Compact Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5 pb-3 border-b border-theme-border">
          <div>
            <p className="text-xs font-mono font-medium tracking-[0.18em] uppercase text-[var(--accent-color)] mb-1">
              Open Source
            </p>
            <h2 className="font-editorial-serif text-[clamp(2.1rem,3.8vw,3.1rem)] font-normal tracking-tight text-theme-text leading-[1.05]">
              GitHub Activity
            </h2>
          </div>

          <a
            href={stats?.profileUrl || "https://github.com/maniraj989"}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1.5 min-h-[34px] text-sm font-medium text-theme-secondary hover:text-theme-text transition-colors shrink-0"
          >
            <span>github.com/maniraj989</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Unified Visualization Card */}
        <GithubContributionGraph
          weeks={weeks}
          monthLabels={monthLabels}
          metrics={metrics}
          userStats={stats}
          totalContributions={totalContributions}
          isLoading={isLoading}
          hasError={hasError}
          isCached={isCached}
          isInView={isInView}
        />
      </SectionReveal>
    </section>
  );
}
