"use client";

import { useState } from "react";
import { DayContribution, MonthLabel, WeekContributions } from "@/lib/github";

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
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function ContributionGraph2D({
  weeks,
  monthLabels,
  isCached,
}: {
  weeks: WeekContributions[];
  monthLabels: MonthLabel[];
  isCached: boolean;
}) {
  const [selectedDay, setSelectedDay] = useState<DayContribution | null>(null);

  const getCellColor = (level: number) => {
    switch (level) {
      case 1:
        return "bg-emerald-200 dark:bg-[#0e4429]";
      case 2:
        return "bg-emerald-400 dark:bg-[#006d32]";
      case 3:
        return "bg-emerald-500 dark:bg-[#26a641]";
      case 4:
        return "bg-emerald-600 dark:bg-[#39d353]";
      default:
        return "bg-theme-elevated";
    }
  };

  return (
    <div>
      {/* Accessible Live Inspection Bar */}
      <div className="mb-4 min-h-[24px] flex flex-wrap items-center justify-between gap-2 text-xs">
        {selectedDay ? (
          <div className="flex items-center gap-2 text-theme-text">
            <span className="font-mono font-semibold">
              {selectedDay.count} {selectedDay.count === 1 ? "contribution" : "contributions"}
            </span>
            <span className="text-theme-muted">on</span>
            <span className="font-medium">{formatDate(selectedDay.date)}</span>
            <span className="px-1.5 py-0.5 rounded bg-theme-elevated border border-theme-border text-[10px] font-mono text-theme-secondary">
              {LEVEL_LABELS[selectedDay.level] ?? "None"}
            </span>
          </div>
        ) : (
          <span className="text-theme-muted">
            Hover or focus any day cell to inspect contribution details
          </span>
        )}
      </div>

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

            <div className="flex gap-[4px]" role="grid" aria-label="2D GitHub contribution calendar">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[4px]" role="row">
                  {week.days.map((day, dIdx) => {
                    const isSelected = selectedDay?.date === day.date;
                    return (
                      <button
                        key={`${day.date}-${dIdx}`}
                        type="button"
                        onMouseEnter={() => setSelectedDay(day)}
                        onFocus={() => setSelectedDay(day)}
                        onClick={() => setSelectedDay(day)}
                        aria-label={`${day.count} contributions on ${formatDate(day.date)}`}
                        title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`}
                        className={`w-[10px] h-[10px] rounded-[2px] transition-transform duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] ${
                          isSelected ? "scale-125 ring-1 ring-[var(--accent-color)] z-10" : "hover:scale-125 hover:z-10"
                        } ${getCellColor(day.level)}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer & Legend */}
      <div className="mt-5 pt-4 border-t border-theme-border flex flex-wrap items-center justify-between gap-3 text-xs text-theme-secondary">
        <div className="flex items-center gap-2.5">
          <span>52-week contribution calendar</span>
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

