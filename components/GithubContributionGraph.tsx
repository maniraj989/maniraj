"use client";

import { useEffect, useState } from "react";
import { MonthLabel, WeekContributions } from "@/lib/github";
import ContributionGraph2D from "./ContributionGraph2D";
import ContributionGraph3D from "./ContributionGraph3D";

type GraphMode = "2d" | "3d";
const STORAGE_KEY = "mani-github-graph-mode";

export default function GithubContributionGraph({
  weeks,
  monthLabels,
  isCached,
  isInView,
}: {
  weeks: WeekContributions[];
  monthLabels: MonthLabel[];
  isCached: boolean;
  isInView: boolean;
}) {
  const [graphMode, setGraphMode] = useState<GraphMode>("3d");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "2d" || saved === "3d") {
        setGraphMode(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleModeChange = (mode: GraphMode) => {
    setGraphMode(mode);
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <div className="p-5 sm:p-7 rounded-xl bg-theme-surface border border-theme-border shadow-sm">
      {/* Mode Switcher Header */}
      <div className="mb-5 pb-4 border-b border-theme-border flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xs font-mono font-semibold tracking-wider uppercase text-theme-secondary">
          Contribution Visualization
        </h3>

        <div
          role="group"
          aria-label="Contribution graph mode"
          className="inline-flex items-center p-1 rounded-md bg-theme-elevated border border-theme-border"
        >
          <button
            type="button"
            onClick={() => handleModeChange("2d")}
            aria-pressed={graphMode === "2d"}
            className={`px-3 h-7 rounded text-xs font-mono font-medium transition-colors duration-150 ${
              graphMode === "2d"
                ? "bg-[var(--accent-color)] text-white shadow-xs"
                : "text-theme-secondary hover:text-theme-text"
            }`}
          >
            2D
          </button>
          <button
            type="button"
            onClick={() => handleModeChange("3d")}
            aria-pressed={graphMode === "3d"}
            className={`px-3 h-7 rounded text-xs font-mono font-medium transition-colors duration-150 ${
              graphMode === "3d"
                ? "bg-[var(--accent-color)] text-white shadow-xs"
                : "text-theme-secondary hover:text-theme-text"
            }`}
          >
            3D
          </button>
        </div>
      </div>

      {/* Active Graph View */}
      <div key={graphMode} className="tab-fade-slide">
        {graphMode === "2d" ? (
          <ContributionGraph2D
            weeks={weeks}
            monthLabels={monthLabels}
            isCached={isCached}
          />
        ) : (
          <ContributionGraph3D
            weeks={weeks}
            isCached={isCached}
            isInView={isInView}
          />
        )}
      </div>
    </div>
  );
}

