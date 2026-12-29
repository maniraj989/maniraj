"use client";

import { DayContribution, MonthLabel, WeekContributions } from "@/lib/github";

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
  selectedDay,
  onSelectDay,
}: {
  weeks: WeekContributions[];
  monthLabels: MonthLabel[];
  selectedDay: DayContribution | null;
  onSelectDay: (day: DayContribution | null) => void;
}) {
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
    <div className="overflow-x-auto no-scrollbar py-2">
      <div className="min-w-[740px] mx-auto">
        {/* Month Labels */}
        <div className="relative h-4 mb-2 pl-8">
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
                      role="gridcell"
                      onMouseEnter={() => onSelectDay(day)}
                      onFocus={() => onSelectDay(day)}
                      onClick={() => onSelectDay(day)}
                      aria-label={`${day.count} contributions on ${formatDate(day.date)}`}
                      title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`}
                      className={`w-[10px] h-[10px] rounded-[2px] transition-transform duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] ${
                        isSelected
                          ? "scale-125 ring-1 ring-[var(--accent-color)] z-10"
                          : "hover:scale-125 hover:z-10"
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
  );
}
